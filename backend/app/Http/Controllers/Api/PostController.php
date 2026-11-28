<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class PostController extends Controller
{
    public function index(): JsonResponse
    {
        $posts = Post::published()
            ->orderByDesc('published_at')
            ->get([
                'id',
                'title',
                'slug',
                'excerpt',
                'cover_image',
                'published_at',
            ]);

        return response()->json([
            'data' => $posts,
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $post = Post::published()->where('slug', $slug)->first();

        if (! $post) {
            return response()->json([
                'message' => 'Post não encontrado.',
            ], 404);
        }

        return response()->json([
            'data' => $post,
        ]);
    }
}
