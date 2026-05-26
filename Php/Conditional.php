<!-- <?php 
   $a = 10;
   if($a%2 == 0) {
       echo "It is an even number.";
   }
   echo "Thank You!";
?> -->



<!-- if else statement => It executes some code even if the condition is false -->

<!-- <?php 
   $a = 11;
   if($a%2 == 0) {
      echo "It is an even number.";
   } else {
      echo "It is an odd number.";
   }
   echo "Thank You!";
 ?> -->


<!-- if else if statement -->

<!-- <?php 
    $marks = 65;
    if ($marks > 90) {
        echo "Excellent";
    } elseif ($marks > 80) {
         echo "A";
    } elseif ($marks > 70) {
         echo "B";
    } elseif ($marks > 60) {
         echo "C";
    } elseif ($marks > 80) {
         echo "D";
    } else {
        echo "Fail";
    }
    echo "Thank You!";
?> -->



<!-- switch statement is used to select one out of multiple blocks of code associated with different conditions. -->

<?php 
    $a = 20;
    $b = 10;
    $operator = "*";

    switch ($operator) {
        case "+":
          echo $a + $b;
          break;
        case "-":
          echo $a - $b;
          break;
        case "*":
          echo $a * $b;
          break;
        case "/":
          echo $a / $b;
          break;
        default: 
         echo "This operation is not yet supported.";
    }
    echo ", Thank You!";
?>
