<?php
require_once __DIR__ . '/ApiHelper.php';

$db = Database::getInstance();
$method = $_SERVER['REQUEST_METHOD'];

try {
    switch ($method) {
        case 'GET':
            $category = $_GET['category'] ?? null;
            
            $sql = "SELECT * FROM faq WHERE is_active = 1";
            $params = [];
            
            if ($category) {
                $sql .= " AND category = ?";
                $params[] = $category;
            }
            
            $sql .= " ORDER BY priority DESC, created_at DESC";
            
            $faqs = $db->fetchAll($sql, $params);
            foreach ($faqs as &$faq) {
                $faq['keywords'] = json_decode($faq['keywords'] ?? '[]', true);
            }
            
            ApiResponse::success($faqs);
            break;

        case 'POST':
            $data = getJsonInput();
            $data = sanitize($data);
            
            if (empty($data['question']) || empty($data['answer'])) {
                ApiResponse::error('Question and answer are required');
            }
            
            $result = $db->insert('faq', [
                'question' => $data['question'],
                'answer' => $data['answer'],
                'keywords' => json_encode($data['keywords'] ?? []),
                'category' => $data['category'] ?? 'general',
                'priority' => $data['priority'] ?? 0,
                'is_active' => $data['is_active'] ?? 1
            ]);
            
            ApiResponse::success(['id' => $result], 'FAQ created successfully', 201);
            break;

        case 'PUT':
            $id = $_GET['id'] ?? null;
            if (!$id) {
                ApiResponse::error('FAQ ID required');
            }
            
            $data = getJsonInput();
            $data = sanitize($data);
            
            $updateData = [];
            $allowedFields = ['question', 'answer', 'keywords', 'category', 'priority', 'is_active'];
            
            foreach ($allowedFields as $field) {
                if (isset($data[$field])) {
                    if ($field === 'keywords') {
                        $updateData[$field] = json_encode($data[$field]);
                    } else {
                        $updateData[$field] = $data[$field];
                    }
                }
            }
            
            if (!empty($updateData)) {
                $db->update('faq', $updateData, 'id = :id', ['id' => $id]);
            }
            
            $faq = $db->fetchOne("SELECT * FROM faq WHERE id = ?", [$id]);
            $faq['keywords'] = json_decode($faq['keywords'] ?? '[]', true);
            
            ApiResponse::success($faq, 'FAQ updated successfully');
            break;

        case 'DELETE':
            $id = $_GET['id'] ?? null;
            if (!$id) {
                ApiResponse::error('FAQ ID required');
            }
            
            $db->update('faq', ['is_active' => 0], 'id = :id', ['id' => $id]);
            ApiResponse::success(null, 'FAQ deleted successfully');
            break;

        default:
            ApiResponse::error('Method not allowed', 405);
    }
} catch (Exception $e) {
    ApiResponse::error('Server error: ' . $e->getMessage(), 500);
}
