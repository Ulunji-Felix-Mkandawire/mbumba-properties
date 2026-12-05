<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreSignupRequest;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class RequestSignupController extends Controller
{
    public function show(){

        return Inertia::render('auth/signup');
    }

    public function signup(StoreSignupRequest $request){
        
        $validated = $request->validated();

        $user = User::create($validated);

        Auth::login($user);

        return redirect()->route('signin');
    }
}
