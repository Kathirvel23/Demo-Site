<?php
require_once __DIR__ . '/ApiHelper.php';

$db = Database::getInstance();
$method = $_SERVER['REQUEST_METHOD'];

try {
    switch ($method) {
        case 'GET':
            $pageName = $_GET['page'] ?? 'home';
            $page = $db->fetchOne(
                "SELECT * FROM pages WHERE page_name = ? AND is_active = 1",
                [$pageName]
            );
            
            if ($page) {
                $page['content'] = json_decode($page['content'], true);
                $page['meta_data'] = json_decode($page['meta_data'] ?? '{}', true);
                ApiResponse::success($page);
            } else {
                ApiResponse::error('Page not found', 404);
            }
            break;

        case 'POST':
            $data = getJsonInput();
            $data = sanitize($data);
            
            $result = $db->insert('pages', [
                'page_name' => $data['page_name'],
                'title' => $data['title'] ?? '',
                'content' => json_encode($data['content'] ?? []),
                'meta_data' => json_encode($data['meta_data'] ?? []),
                'is_active' => $data['is_active'] ?? 1
            ]);
            
            ApiResponse::success(['id' => $result], 'Page created successfully', 201);
            break;

        case 'PUT':
            $pageName = $_GET['page'] ?? null;
            if (!$pageName) {
                ApiResponse::error('Page name required');
            }
            
            $data = getJsonInput();
            $data = sanitize($data);
            
            $updateData = [];
            if (isset($data['title'])) $updateData['title'] = $data['title'];
            if (isset($data['content'])) $updateData['content'] = json_encode($data['content']);
            if (isset($data['meta_data'])) $updateData['meta_data'] = json_encode($data['meta_data']);
            if (isset($data['is_active'])) $updateData['is_active'] = $data['is_active'];
            
            $db->update('pages', $updateData, 'page_name = :page_name', ['page_name' => $pageName]);
            
            $updated = $db->fetchOne("SELECT * FROM pages WHERE page_name = ?", [$pageName]);
            $updated['content'] = json_decode($updated['content'], true);
            
            ApiResponse::success($updated, 'Page updated successfully');
            break;

        case 'DELETE':
            $pageName = $_GET['page'] ?? null;
            if (!$pageName) {
                ApiResponse::error('Page name required');
            }
            
            $db->update('pages', ['is_active' => 0], 'page_name = :page_name', ['page_name' => $pageName]);
            ApiResponse::success(null, 'Page deleted successfully');
            break;

        default:
            ApiResponse::error('Method not allowed', 405);
    }
} catch (Exception $e) {
    ApiResponse::error('Server error: ' . $e->getMessage(), 500);
}
