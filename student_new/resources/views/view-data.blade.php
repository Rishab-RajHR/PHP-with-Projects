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

<div class="container">
    @php
    print_r($employee);
    @endphp
<table class="table">
      <thead>
          <tr>
          <a href="" class="btn btn-info m-5">Add</a>
              <th>#</th>
              <th>Employee Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Gender</th>
          </tr>

          <tbody>
            @foreach ($employee as $key => $val)
            <tr>
                 <td>{{++$key}}</td>
                 <td>{{$val['name']}}</td>
                 <td>{{$val['email']}}</td>
                 <td>{{$val['address']}}</td>
                 <td>{{$val['gender']}}</td>
                 <td>
                    <a href="" class="btn btn-sm btn-success">Update</a>
                    <a href="" class="btn btn-sm btn-danger">Delete</a>
                 </td>
            </tr>
            @endforeach
              <tr>

              </tr>
          </tbody>
      </thead>
</table>
</div>

</body>
</html>
