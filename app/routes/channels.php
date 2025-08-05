<?php
use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('chat', function ($user) {
    return auth()->check();  // 認証済ユーザーのみ参加可
});
