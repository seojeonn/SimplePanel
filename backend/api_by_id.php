<?php
header('Content-Type: application/json; charset=utf-8');
include __DIR__ . '/data.php';

$id = isset($_GET['id']) ? (int) $_GET['id'] : 0;
$encontrado = null;

foreach($distros as $d) {
    if($d['id'] === $id) {
        $encontrado = $d;
        break;
    }
}

if($encontrado) {
    echo json_encode($encontrado, JSON_UNESCAPED_UNICODE);
}else{
    echo json_encode(["mensaje" => "No encontrado"], JSON_UNESCAPED_UNICODE);
}
?>