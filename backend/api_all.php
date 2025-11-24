<?php
header('Content-Type: application/json; charset=utf-8');
include __DIR__ . '/data.php';

echo json_encode($distros, JSON_UNESCAPED_UNICODE);
?>