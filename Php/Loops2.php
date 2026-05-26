<!-- do-while Loop is similar to while loop which executes atleast once even if the condition is false -->

<!-- 
<?php 
   $n = 1;
   do {
      echo $n*2;
      $n++;
   } while ($n <= 10);
?> -->


<!-- for loop has three parts Initialization, Condition and Iteration -->

<!-- <?php 
  for($n=1; $n<=10; $n++) {
      echo $n*2;
  }
?> -->


<!-- foreach loop is a special loop that is created only for arrays. -->

<?php 
   $arr = array(2,4,6,8,10);
   foreach($arr as $num) {
      echo $num ." ";
   }
?>