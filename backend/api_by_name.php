<?php
header('Content-Type: application/json; charset=utf-8');
include __DIR__ . '/data.php';

$nombre = isset($_GET['nombre']) ? trim($_GET['nombre']) : '';
$resultados = [];

if($nombre !== '') {
    foreach ($distros as $d) {
        if(strcasecmp($d['nombre'], $nombre) === 0) {
            $resultados[] = $d;
        }
    }
}

if(!empty($resultados)) {
    echo json_encode($resultados, JSON_UNESCAPED_UNICODE);
}else{
    echo json_encode(["mensaje" => "No encontrado"], JSON_UNESCAPED_UNICODE);
}
?>