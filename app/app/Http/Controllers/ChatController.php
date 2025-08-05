<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Events\ChatMessageSent;
use App\Models\Message;
use Illuminate\Http\Request;

class ChatController extends Controller
{
    // 認証ミドルウェアを適用（必要に応じて）
    /*
    public function __construct()
    {
        $this->middleware('auth');
    }
    */

    // 直近メッセージ取得
    public function index()
    {
        return Message::with('user')
                      ->latest()
                      ->take(50)
                      ->get()
                      ->reverse()  // 古い順に並べ替え
                      ->values();
    }

    // メッセージ送信
    public function send(Request $request)
    {
        $validated = $request->validate([
            'body' => 'required|string|max:1000',
        ]);

        $message = Message::create([
            'user_id' => $request->user()->id,
            'body'    => $validated['body'],
        ]);

        //broadcast(new ChatMessageSent($message))->toOthers();
        event(new ChatMessageSent($message));
        return response()->json($message->load('user'));
    }
}
