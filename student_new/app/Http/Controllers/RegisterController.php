<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Employee;

class RegisterController extends Controller
{
    public function index(){
        return view('form');
    }

  public function register(Request $request){
       print_r($request->all());

        $request->validate([
        "name" => "required",
        "email" => 'required|email',
        "address" => "required",
        "gender" => "required",
    ]);

    $employee = new Employee;
    $employee->id = mt_rand(1111,9999);
    $employee->name = $request['name'];
    $employee->email = $request['email'];
    $employee->address = $request['address'];
    $employee->gender = $request['gender'];
    $employee->save();

    return redirect('view');
  }

  public function view_employee(){

     $employee = Employee::all();
     $data  = compact('employee');
     return view('view-data')->with($data);
  }
}
