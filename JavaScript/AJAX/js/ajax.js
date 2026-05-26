// It is a technique to initiate an HTTP request through javascript without reloading a web page.

/*
If on any user action we want to make changes in the loaded web page, we can do it by using JavaScript by changing the HTML elements.

It we also want to update the database or to get some information, we need to use AJAX.
*/


function loadData() {
  fetch("data.php")
    .then(response => response.text())
    .then(data => {
      document.getElementById("result").innerHTML = data;
    })
    .catch(error => console.log(error))
}




// AJAX code
httpRequest = new XMLHttpRequest();
httpRequest.onreadystatechange = postAjaxFunction;
httpRequest.open('POST', 'update_database.php');
httpRequest.setRequestHeader('Content-Type','application/x-www-form-urlencoded');
httpRequest.send('email=alex@12gmail.com');

function postAjaxFunction() {
    if(httpRequest.readyState === XMLHttpRequest.DONE) {
        if(httpRequest.status === 200) {
            var response = JSON.parse(httpRequest.responseText);
            arguments;
            alert(response.name + "-" + response.message);
        }else{
           alert("Something went wrong.");
        }
    }
}