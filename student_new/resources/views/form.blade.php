<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Registration</title>

  <!-- Bootstrap CDN -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>

<div class="container mt-5">

    <h1>Registration</h1>


    <form action="{{ url('/register') }}" method="POST">
        @csrf

        <div class="mb-3  d-block">
            <label>Name</label>
            <input type="text" name="name" value="{{ old('name') }}" class="form-control">

            <span class="text-danger">
                @error('fullname')
                {{ $message }}
                @enderror
            </span>
        </div>
        <div class="mb-3">
            <label>Email</label>
            <input type="email" name="email"
             value="{{ old('email') }}"
            class="form-control">

             <span class="text-danger">
                @error('email')
                {{ $message }}
                @enderror
            </span>
        </div>
        <div class="mb-3">
            <label>Address</label>
            <textarea type="text" name="address"
            class="form-control">{{old('address')}}</textarea>

             <span class="text-danger">
                @error('address')
                {{ $message }}
                @enderror
            </span>
        </div>

        <div class="mb-3">
            <label>Gender</label>
           <input type="radio" name="gender" value="M">Male
           <input type="radio" name="gender" value="F">Female
           <input type="radio" name="gender" value="O">Others

             <span class="text-danger">
                @error('gender')
                {{ $message }}
                @enderror
            </span>
        </div>

        <button type="submit" class="btn btn-success mt-3">Submit</button>
    </form>
</div>

</body>
</html>
