<?php
use App\Http\Controllers\ChatController;

Route::prefix('api')->middleware('auth')->group(function () {
    Route::get('/chat/messages', [ChatController::class, 'index']);
    Route::post('/chat/messages', [ChatController::class, 'send']);
});
