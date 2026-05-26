<?php 
// Multidimensional Array => These are the array of arrays. 

$students = array (
   "Amit" => array(
      "Physics" => 77,
      "Chemistry" => 86,
       "Maths" => 84
   ),
   "Chirag" => array(
      "Physics" => 84,
      "Chemistry" => 92,
       "Maths" => 78
   ),
   "Vandhana" => array(
      "Physics" => 91,
      "Chemistry" => 88,
       "Maths" => 97
   )
);
  
foreach ($students as $student => $subjects) {
    foreach ($subjects as $subject => $mark) {
         echo $student . " has scored " . $mark . " in " . $subject . "\n";
      }
}

?>