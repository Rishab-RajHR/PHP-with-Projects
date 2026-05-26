<?php


use App\Http\Controllers\RegisterController;

use Illuminate\Support\Facades\Route;


// Route::get('/', function () {
//     return view('welcome');
// });

// Route::get('/{value?}',function($value=null){
//      return view('welcome2')->with(['value'=>$value]);
// });

// Route::get('/demo',[DemoController::class,'index']);

Route::get('/form',[RegisterController::class, 'index']);
Route::post('/register',[RegisterController::class, 'register']);
Route::post('/view',[RegisterController::class, 'view_employee']);

// Route::get('/form', function () {
//      return "Working";
// });
?>
