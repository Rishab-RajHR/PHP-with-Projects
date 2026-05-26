<!-- Loops are used to run a block of code multiple times 
1) while
2) do-while
3) for
4) foreach
-->


<!-- while loop executes a block of code if and as long as a specific condition is true -->

<!-- <?php 
   $n = 1;
   while ($n <= 10) {
      echo $n*2;
      $n++;
   }
?> -->



<!-- <?php 
   $n = 1;
   while($n <= 10){
       echo $n*2;
       if($n == 5) {
           break;
       }
       $n++;
   } 
?> -->



<!--  continue keyword skips the current iteration
 
 <?php 
   $n = 1;
   while($n <= 10){
       echo $n*2;
       if($n == 5) {
           continue;  // infinite loop
       }
       $n++;
   } 
?> -->



<?php 
   $n = 1;
   while ($n <= 10) {
      $n++;
      if ($n == 5) {
          continue;
      }
      echo $n*2;
   }
?>





