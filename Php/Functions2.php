<!-- Naming a function => 
 1) Can only contain alpha-numeric characters or the underscore.
 2) It cannot contain special characters like !,-, $, etc.
 3) It cannot start with a number.
 4) Use an underscore if the name contains two or more words.
 5) Name should be self-explanatory. -->

<?php 
    function get_max ($a, $b) {
        if($a > $b) {
            return $a;
        } else {
            return $b;
        }
        $max = get_max(5, 10);
        echo $max;
    }
?>


<!--  Scope of a variable  
  1) Locally (local variable) 
     => Defined within a function.
     => Their scope is limited to only inside of the function.
  2) Globally (Global variable)
     => Defined outside a function.
     => Their scope is limited to only outside the function.-->


<!-- Local Scope -->
<?php 
    function get_max ($a, $b) {
        if($a > $b) {
            return $a;
        } else {
            return $b;
        }
        $max = get_max(5, 10);
        echo $max;
    }
?>



<!-- Global Scope -->
<?php 
    $abc = "Hello World";

    function a(){
        $abc = "Hey";
        echo $abc;
    }

    function b(){
       echo $abc;
    }

    a();
    b();
    echo $abc;
?>