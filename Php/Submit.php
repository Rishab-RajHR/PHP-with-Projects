<!-- 1) The web server searches for the PHP file on its computer and starts executing it.
 2) Data is converted into an associative array and is further stored in $_GET or $_POST superglobal varibles.
 3) The data is accessed using the superglobal variables.
 4) Data is stored in the database. -->


 <?php 
   $email = $_POST['email'];
   $password = $_POST['password'];
   echo $email;
   echo $password;
 ?>


 <?php 
   $email = $_GET['email'];
   $password = $_GET['password'];
   echo $email;
   echo $password;
 ?>

