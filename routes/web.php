<?php

use App\Http\Controllers\RequestLogoutController;
use App\Http\Controllers\RequestSigninController;
use App\Http\Controllers\RequestSignupController;
use Illuminate\Support\Facades\Route;

/**
 * Guest routes
 * 
 */
Route::middleware(['guest'])->group( function(){
    /**
     * Show sign up & sign in pages
     */
    Route::inertia('/signup', 'auth/signup')->name('signup');
    Route::inertia('/signin', 'auth/signin')->name('signin');

    /**
     * Show welcome page
     */
    Route::inertia('/', 'welcome')->name('welcome');

    /**
     * Handle sign up $ sign in requests
     */
    Route::post('/singup', [RequestSignupController::class, 'signup'])->name('signup');
    Route::post('/signin', [RequestSigninController::class, 'signin'])->name('signin');

});

/**
 * Auth routes
 * 
 */
Route::middleware(['auth'])->group(function(){
    /**
     * Handle logout request
     */
    Route::post('/logout', [RequestLogoutController::class, 'logout'])->name('logout');

});

