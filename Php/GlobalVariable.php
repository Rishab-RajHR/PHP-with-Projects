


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




<!-- <?php 
    $abc = "Hello World";

    function a() {
        global $abc;
        $abc = "Hey";
        echo $abc;
    }

    a();
    echo $abc;
?> -->


<!-- $GLOBAL => associative array -->

<?php 
     $abc = "Hello World";

     function a() {
        $GLOBALS['abc'] = "Hey";
        echo $GLOBALS['abc'];
     }
     a();
     echo $abc;
?>


<!-- Superglobal => It is a variable that is always available in all scopes. This means, it can be accessed from outside of a function or from inside of a function. 
    1)  They have a specific purpose.
    2) They are built-in and cannot be defined externally.
    3) They can be modified.
    4) They always exist as an associative array.]5) As a convention, they are named in capital letters.-->