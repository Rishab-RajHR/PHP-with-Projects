<!-- cookies
setcookie() => setcookie("key","value", time()+3600); 
(Cookie information is stored in the browser in the form of key-value pairs.)
Syntax => $value = $_COOKIE['key'];
-->

<?php
    $db_hostname = "127.0.0.1";
    $db_username = "root";
    $db_password = "";
    $db_name = "test";

    $conn = mysqli_connect($db_hostname, $db_username, $db_password, $db_name);
    if (!$conn) {
       echo "Connection failed: " . mysqli_connect_error();
       exit;
    }

    $email=$_POST['email'];
    $password=$_POST['password'];

    $sql = "SELECT * FROM users WHERE email='$email' AND password='$password'";

    $result = mysqli_query($conn, $sql);
    if (!$result) {
       echo "Error: " . mysqli_error($conn);
       exit;
    }

    setcookie("user_id", $row['id'],time()+3600);
    setcookie("name", $row['name'],time()+3600);
    $row = mysqli_fetch_assoc($result);
    if ($row) {
       echo "Hello " . $row['name'] . "<br/>";
       ?>
       echo <a href="dashboard.php"> Click Here</a>;
       <?php
    } else {
       echo "Login Failed<br/>";
    }
    mysqli_close($conn);
?>