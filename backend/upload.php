<?php
$uploadDir = __DIR__ . '/uploads';
if(!is_dir($uploadDir)) {
    mkdir($uploadDir, 0777, true);
}

if(!isset($_FILES['archivo']) || $_FILES['archivo']['error'] === UPLOAD_ERR_NO_FILE) {
    echo 'No se envió nada.';
    exit;
}

$file = $_FILES['archivo'];

if($file['error'] !== UPLOAD_ERR_OK) {
    echo 'Error al subir el archivo.';
    exit;
}

if($file['size'] > 15 * 1024 * 1024) {
    echo 'El archivo debe pesar menos de 15 MB.';
    exit;
}

$ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
if($ext !== 'csv' && $ext !== 'jpg') {
    echo 'Formato no permitido. Solo CSV y JPG.';
    exit;
}

$target = $uploadDir . '/' . basename($file['name']);
if(move_uploaded_file($file['tmp_name'], $target)) {
    echo 'Carga exitosa: ' . htmlspecialchars($file['name']);
}else{
    echo 'No se pudo guardar el archivo.';
}
?>