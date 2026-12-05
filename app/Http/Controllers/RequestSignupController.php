<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class RequestSignupController extends Controller
{
    public function show(){

        return Inertia::render('auth/signup');
    }
}
