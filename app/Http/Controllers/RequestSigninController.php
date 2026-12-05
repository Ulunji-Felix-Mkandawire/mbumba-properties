<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreSigninRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class RequestSigninController extends Controller
{
    public function show()
    {

        return Inertia::render('auth/signin');
    }

    public function signin(StoreSigninRequest $request)
    {

        $validated = $request->validated();
        
        if(Auth::attempt($validated))
            {
                $request->session()->regenerate();

                return redirect()->route('welcome');
            }

        return redirect()->back()->withErrors(['error' => 'Invalid email or password, please try again!']);
    }
}
