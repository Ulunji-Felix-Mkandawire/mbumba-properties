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
     * Show welcome page
     */
    Route::inertia('/', 'welcome')->name('welcome');

    /**
     * Show sign up & sign in pages
     */
    Route::get('/signup', [RequestSignupController::class, 'show'])->name('signup');
    Route::get('/signin', [RequestSigninController::class, 'show'])->name('signin');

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

