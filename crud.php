<?php
$host = 'localhost';
$user = 'root';
$pass = '';
$db = 'calculator_db';

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) die("Connection failed: " . $conn->connect_error);

$action = $_POST['action'] ?? $_GET['action'] ?? '';

if ($action == 'create') {
    $expression = $_POST['expression'];
    $result = 'Error';
    if (preg_match('/^[0-9+\-.*\/() ]+$/', $expression)) {
        try { @eval('$res = '.$expression.';'); $result = strval($res); }
        catch(Exception $e) { $result = 'Error'; }
    }
    $stmt = $conn->prepare("INSERT INTO calculations (expression,result) VALUES (?,?)");
    $stmt->bind_param("ss",$expression,$result);
    $stmt->execute();
    echo json_encode(['status'=>'success','result'=>$result]);
}

elseif ($action == 'read') {
    $res = $conn->query("SELECT * FROM calculations ORDER BY id ASC");
    $rows = [];
    while($row = $res->fetch_assoc()) $rows[] = $row;
    echo json_encode($rows);
}

elseif ($action == 'delete') {
    $conn->query("TRUNCATE TABLE calculations");
    echo json_encode(['status'=>'deleted']);
}
?>
