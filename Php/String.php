<!-- String is a sequence of characters -->

<!-- $variable = 'Hello'; -->

<!--  Escape Characters => Denoted by a backward slash(\) and escapes the character that follows it. Example - \n. \t, etc.
  1) Adds a special meaning to the character.
  2) Removes the special meaning from the character.
  
  \n => Adds a new line.
  \t => Adds a tab space.
  -->

<!-- <?php  
   $name = "Alex";
   echo "Hello $name!\n";
   echo "Hope you are having a great time.";
?>   -->

<!-- Escape character also removes the special meaning from a special character and treats it like a normal text. -->

<!-- <?php  
   $name = "Alex";
   echo "Hello "\$name\"!\n";
   echo "Hope you are having a great time.";
?>   -->


<!-- String concatenation join two strings  -->

<?php 
    $name = "Alex";
    echo 'Hello ' . $name . '!';
 ?>