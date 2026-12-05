<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class RequestSigninController extends Controller
{
    public function show(){
        
        return Inertia::render('auth/signin');
    }
}
