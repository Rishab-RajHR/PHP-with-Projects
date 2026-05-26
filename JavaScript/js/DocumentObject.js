// innerHTML => It helps to fetch the content of the element.

let el = document.getElementById("abc");
alert(el.innerHTML);

// Changing the peoperties of innerHTML
el.innerHTML = "This is some new content.";

// Changing the color of the innerHTML
el.style.color = "red";



// Event Handler : OnClick
// It is used to capture user clicks.

let el2 = document.getElementById("abc");
el2.onclick = function() {
    /*this code will be executed when the element is clicked */
    alert("Element is clicked.")
}