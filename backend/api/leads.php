<?php
require_once __DIR__ . '/ApiHelper.php';

$db = Database::getInstance();
$method = $_SERVER['REQUEST_METHOD'];

try {
    switch ($method) {
        case 'GET':
            $status = $_GET['status'] ?? null;
            
            $sql = "SELECT * FROM leads";
            $params = [];
            
            if ($status) {
                $sql .= " WHERE status = ?";
                $params[] = $status;
            }
            
            $sql .= " ORDER BY created_at DESC";
            
            $leads = $db->fetchAll($sql, $params);
            ApiResponse::success($leads);
            break;

        case 'POST':
            $data = getJsonInput();
            $data = sanitize($data);
            
            $required = ['email'];
            foreach ($required as $field) {
                if (empty($data[$field])) {
                    ApiResponse::error("Field '{$field}' is required");
                }
            }
            
            $result = $db->insert('leads', [
                'name' => $data['name'] ?? null,
                'email' => $data['email'],
                'phone' => $data['phone'] ?? null,
                'company' => $data['company'] ?? null,
                'interest' => $data['interest'] ?? null,
                'message' => $data['message'] ?? null,
                'source' => $data['source'] ?? 'website',
                'session_id' => $data['session_id'] ?? null,
                'status' => 'new'
            ]);
            
            $db->insert('analytics_events', [
                'event_type' => 'lead_captured',
                'event_data' => json_encode(['lead_id' => $result, 'email' => $data['email']]),
                'session_id' => $data['session_id'] ?? null
            ]);
            
            ApiResponse::success(['id' => $result], 'Lead captured successfully', 201);
            break;

        case 'PUT':
            $id = $_GET['id'] ?? null;
            if (!$id) {
                ApiResponse::error('Lead ID required');
            }
            
            $data = getJsonInput();
            $data = sanitize($data);
            
            $updateData = [];
            $allowedFields = ['name', 'email', 'phone', 'company', 'interest', 'message', 'status', 'notes'];
            
            foreach ($allowedFields as $field) {
                if (isset($data[$field])) {
                    $updateData[$field] = $data[$field];
                }
            }
            
            if (!empty($updateData)) {
                $db->update('leads', $updateData, 'id = :id', ['id' => $id]);
            }
            
            $lead = $db->fetchOne("SELECT * FROM leads WHERE id = ?", [$id]);
            ApiResponse::success($lead, 'Lead updated successfully');
            break;

        case 'DELETE':
            $id = $_GET['id'] ?? null;
            if (!$id) {
                ApiResponse::error('Lead ID required');
            }
            
            $db->query("DELETE FROM leads WHERE id = ?", [$id]);
            ApiResponse::success(null, 'Lead deleted successfully');
            break;

        default:
            ApiResponse::error('Method not allowed', 405);
    }
} catch (Exception $e) {
    ApiResponse::error('Server error: ' . $e->getMessage(), 500);
}
