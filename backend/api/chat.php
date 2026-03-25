<?php
require_once __DIR__ . '/ApiHelper.php';

$db = Database::getInstance();
$method = $_SERVER['REQUEST_METHOD'];

function matchFAQ($message, $faqs) {
    $message = strtolower(trim($message));
    $bestMatch = null;
    $highestPriority = -1;

    foreach ($faqs as $faq) {
        $keywords = json_decode($faq['keywords'] ?? '[]', true);
        $question = strtolower($faq['question']);

        foreach ($keywords as $keyword) {
            if (strpos($message, strtolower($keyword)) !== false) {
                if ($faq['priority'] > $highestPriority) {
                    $highestPriority = $faq['priority'];
                    $bestMatch = $faq;
                }
            }
        }

        if (strpos($message, substr($question, 0, 10)) !== false && $faq['priority'] > $highestPriority) {
            $highestPriority = $faq['priority'];
            $bestMatch = $faq;
        }
    }

    return $bestMatch;
}

function callAIApi($message, $context = '') {
    $apiKey = ''; // Set your OpenAI API key here
    $apiUrl = 'https://api.openai.com/v1/chat/completions';

    $systemPrompt = "You are an AI assistant for a website enhancement service called Smart Website Demo. 
    Your role is to help visitors understand the benefits of upgrading their websites with CMS, Chatbot, and Dashboard features.
    Be friendly, professional, and helpful. Keep responses concise and informative.
    Context: " . ($context ?: 'General inquiry about website enhancement services.');

    $data = [
        'model' => 'gpt-3.5-turbo',
        'messages' => [
            ['role' => 'system', 'content' => $systemPrompt],
            ['role' => 'user', 'content' => $message]
        ],
        'temperature' => 0.7,
        'max_tokens' => 500
    ];

    $ch = curl_init($apiUrl);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => json_encode($data),
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER => [
            'Content-Type: application/json',
            'Authorization: Bearer ' . $apiKey
        ],
        CURLOPT_TIMEOUT => 30
    ]);

    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($httpCode === 200) {
        $result = json_decode($response, true);
        return $result['choices'][0]['message']['content'] ?? 'Sorry, I could not process that.';
    }

    return 'AI service is currently unavailable. Please try again later.';
}

function trackEvent($db, $eventType, $data, $sessionId = null) {
    $db->insert('analytics_events', [
        'event_type' => $eventType,
        'event_data' => json_encode($data),
        'session_id' => $sessionId,
        'created_at' => date('Y-m-d H:i:s')
    ]);
}

try {
    switch ($method) {
        case 'POST':
            $data = getJsonInput();
            $message = sanitize($data['message'] ?? '');
            $sessionId = $data['session_id'] ?? generateSessionId();
            $chatMode = $data['mode'] ?? 'faq';
            $visitorId = $data['visitor_id'] ?? null;

            if (empty($message)) {
                ApiResponse::error('Message is required');
            }

            $messages = $data['history'] ?? [];
            $messages[] = ['role' => 'user', 'content' => $message];

            $faqs = $db->fetchAll("SELECT * FROM faq WHERE is_active = 1 ORDER BY priority DESC");
            $faqMatch = matchFAQ($message, $faqs);

            $response = '';
            $source = 'faq';

            if ($faqMatch) {
                $response = $faqMatch['answer'];
                $db->query("UPDATE faq SET usage_count = usage_count + 1 WHERE id = ?", [$faqMatch['id']]);
                $source = 'faq';
            } elseif ($chatMode === 'ai') {
                $cmsContent = $db->fetchOne("SELECT content FROM pages WHERE page_name = 'home'");
                $context = $cmsContent ? json_decode($cmsContent['content'], true) : '';
                $response = callAIApi($message, json_encode($context));
                $source = 'ai';
            } else {
                $response = "I'm not sure I understand that. Could you rephrase your question, or try one of these topics:\n\n" .
                           "• Our services\n• Pricing plans\n• How to get started\n• Contact information";
                $source = 'faq';
            }

            $messages[] = ['role' => 'assistant', 'content' => $response];

            $chatLogId = $db->insert('chat_logs', [
                'session_id' => $sessionId,
                'visitor_id' => $visitorId,
                'messages' => json_encode($messages),
                'source' => $source,
                'plan_type' => $chatMode === 'ai' ? 'premium' : 'basic'
            ]);

            trackEvent($db, 'chat_message', [
                'message' => $message,
                'response' => $response,
                'source' => $source
            ], $sessionId);

            ApiResponse::success([
                'response' => $response,
                'source' => $source,
                'session_id' => $sessionId,
                'chat_log_id' => $chatLogId
            ]);
            break;

        case 'GET':
            $sessionId = $_GET['session_id'] ?? null;
            
            if ($sessionId) {
                $chat = $db->fetchOne(
                    "SELECT * FROM chat_logs WHERE session_id = ? ORDER BY created_at DESC LIMIT 1",
                    [$sessionId]
                );
                if ($chat) {
                    $chat['messages'] = json_decode($chat['messages'], true);
                    ApiResponse::success($chat);
                } else {
                    ApiResponse::error('Chat session not found', 404);
                }
            } else {
                $faqs = $db->fetchAll("SELECT * FROM faq WHERE is_active = 1");
                ApiResponse::success(['faqs' => $faqs]);
            }
            break;

        default:
            ApiResponse::error('Method not allowed', 405);
    }
} catch (Exception $e) {
    ApiResponse::error('Server error: ' . $e->getMessage(), 500);
}
