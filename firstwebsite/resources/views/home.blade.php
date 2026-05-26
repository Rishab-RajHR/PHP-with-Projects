<!DOCTYPE html>
<html>
<head>
<title>Page Title</title>
@vite('resources/css/app.css')
@vite('resources/js/app.js')
</head>
<body>
    <h1>Home</h1>
     <form action="{{ route('formsubmitted') }}" method="post">
         @csrf
         <label for="fullname">Full name:</label>
         <input type="text" id="fullname" name="fullname" placeholder="Type your full name!" required>
         <br><br>
         <label for="email">E-mail:</label>
         <input type="text" id="email" name="email" placeholder="Type your e-mail!" required>
         <br><br>
         <button type="submit">Submit</button>
     </form>
</body>
</html>
