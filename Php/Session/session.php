<!-- It is a small piece of information stored on the server (host computer).
 Syntax => session_start();
 $_SESSION['user_id']=3;
 $user_id = $_SESSION['user_id']
 -->

 <!-- Unable to locate PHPSESSID, why?
  1) The user is visiting the website for the first time.
  2) The user has deleted the cookie from the browser.
  3) The user has edited the sessioin id which does not macth to the session stored on the server.
  4) The session stored in the server has expired or deleted. -->

  <!-- 1. session_start() finds the session and assigns it to $_SESSION variable.
   2. Using $_SESSION variable without calling session_start() will throw an error. -->


<!-- cookies
setcookie() => setcookie("key","value", time()+3600); 
(Cookie information is stored in the browser in the form of key-value pairs.)
Syntax => $value = $_COOKIE['key'];
-->




<?php
    session_start();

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

    // setcookie("user_id", $row['id'],time()+3600);
    // setcookie("name", $row['name'],time()+3600);
    // $row = mysqli_fetch_assoc($result);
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