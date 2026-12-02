<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Post;
use Illuminate\Http\Request;

class PostController extends Controller
{
    public function index()
    {
        $keyword = request('keyword');

        $query = Post::latest();

        if ($keyword) {
            $query->where('title', 'like', '%' . $keyword . '%');
        }

        $posts = $query->get();

        return $posts;
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required',
            'content' => 'required',
            'user' => 'required',
        ]);

        $post = Post::create($validated);

        return response()->json(
            [
                'message' => '投稿を登録しました',
                'post' => $post,
            ],
            201,
        );
    }

    public function destroy(Post $post)
    {
        $post->delete();

        return response()->json([
            'message' => '投稿を削除しました!',
        ]);
    }

    public function update(Request $request, Post $post)
    {
        $validated = $request->validate([
            'title' => 'required',
            'content' => 'required',
            'user' => 'required',
        ]);

        $post->update($validated);

        return response([
            'message' => '投稿を更新しました!',
            'post' => $post,
        ]);
    }


}
