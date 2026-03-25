<?php
require_once __DIR__ . '/ApiHelper.php';

$db = Database::getInstance();
$method = $_SERVER['REQUEST_METHOD'];

function getStats($db) {
    $today = date('Y-m-d');
    $weekAgo = date('Y-m-d', strtotime('-7 days'));
    $monthAgo = date('Y-m-d', strtotime('-30 days'));

    $totalVisitors = $db->fetchOne("SELECT COUNT(DISTINCT visitor_id) as count FROM analytics_events WHERE event_type = 'page_view'")['count'] ?? 0;
    $todayVisitors = $db->fetchOne("SELECT COUNT(DISTINCT visitor_id) as count FROM analytics_events WHERE event_type = 'page_view' AND DATE(created_at) = ?", [$today])['count'] ?? 0;
    
    $totalChats = $db->fetchOne("SELECT COUNT(*) as count FROM chat_logs")['count'] ?? 0;
    $aiChats = $db->fetchOne("SELECT COUNT(*) as count FROM chat_logs WHERE source = 'ai'")['count'] ?? 0;
    $faqChats = $db->fetchOne("SELECT COUNT(*) as count FROM chat_logs WHERE source = 'faq'")['count'] ?? 0;
    
    $totalLeads = $db->fetchOne("SELECT COUNT(*) as count FROM leads")['count'] ?? 0;
    $newLeads = $db->fetchOne("SELECT COUNT(*) as count FROM leads WHERE status = 'new'")['count'] ?? 0;
    $qualifiedLeads = $db->fetchOne("SELECT COUNT(*) as count FROM leads WHERE status = 'qualified'")['count'] ?? 0;

    $topQueries = $db->fetchAll("
        SELECT question, usage_count 
        FROM faq 
        WHERE is_active = 1 
        ORDER BY usage_count DESC 
        LIMIT 5
    ");

    $recentChats = $db->fetchAll("
        SELECT session_id, source, created_at 
        FROM chat_logs 
        ORDER BY created_at DESC 
        LIMIT 10
    ");

    $recentLeads = $db->fetchAll("
        SELECT id, name, email, interest, status, created_at 
        FROM leads 
        ORDER BY created_at DESC 
        LIMIT 10
    ");

    $dailyStats = $db->fetchAll("
        SELECT DATE(created_at) as date, 
               COUNT(DISTINCT visitor_id) as visitors,
               COUNT(*) as events
        FROM analytics_events 
        WHERE created_at >= ?
        GROUP BY DATE(created_at)
        ORDER BY date ASC
    ", [$weekAgo]);

    $eventBreakdown = $db->fetchAll("
        SELECT event_type, COUNT(*) as count 
        FROM analytics_events 
        WHERE created_at >= ?
        GROUP BY event_type
    ", [$monthAgo]);

    return [
        'overview' => [
            'total_visitors' => $totalVisitors,
            'today_visitors' => $todayVisitors,
            'total_chats' => $totalChats,
            'ai_chats' => $aiChats,
            'faq_chats' => $faqChats,
            'total_leads' => $totalLeads,
            'new_leads' => $newLeads,
            'qualified_leads' => $qualifiedLeads
        ],
        'top_queries' => $topQueries,
        'recent_chats' => $recentChats,
        'recent_leads' => $recentLeads,
        'daily_stats' => $dailyStats,
        'event_breakdown' => $eventBreakdown,
        'generated_at' => date('Y-m-d H:i:s')
    ];
}

try {
    switch ($method) {
        case 'GET':
            $type = $_GET['type'] ?? 'overview';
            
            switch ($type) {
                case 'overview':
                    $stats = getStats($db);
                    ApiResponse::success($stats);
                    break;
                    
                case 'visitors':
                    $visitors = $db->fetchAll("
                        SELECT visitor_id, COUNT(*) as views, MAX(created_at) as last_visit
                        FROM analytics_events 
                        WHERE event_type = 'page_view'
                        GROUP BY visitor_id 
                        ORDER BY last_visit DESC
                        LIMIT 100
                    ");
                    ApiResponse::success($visitors);
                    break;
                    
                case 'leads':
                    $leads = $db->fetchAll("SELECT * FROM leads ORDER BY created_at DESC");
                    ApiResponse::success($leads);
                    break;
                    
                case 'chats':
                    $chats = $db->fetchAll("SELECT * FROM chat_logs ORDER BY created_at DESC LIMIT 50");
                    foreach ($chats as &$chat) {
                        $chat['messages'] = json_decode($chat['messages'], true);
                    }
                    ApiResponse::success($chats);
                    break;
                    
                default:
                    ApiResponse::error('Invalid stats type');
            }
            break;

        case 'POST':
            $data = getJsonInput();
            $data = sanitize($data);
            
            $eventType = $data['event_type'] ?? 'custom';
            unset($data['event_type']);
            
            $result = $db->insert('analytics_events', [
                'event_type' => $eventType,
                'event_data' => json_encode($data),
                'visitor_id' => $data['visitor_id'] ?? null,
                'session_id' => $data['session_id'] ?? null,
                'page_url' => $data['page_url'] ?? '',
                'referrer' => $data['referrer'] ?? '',
                'created_at' => date('Y-m-d H:i:s')
            ]);
            
            ApiResponse::success(['id' => $result], 'Event tracked');
            break;

        default:
            ApiResponse::error('Method not allowed', 405);
    }
} catch (Exception $e) {
    ApiResponse::error('Server error: ' . $e->getMessage(), 500);
}
