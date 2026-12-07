<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Post;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;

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
            'data' => $posts->map(function (Post $post) {
                return [
                    'id' => $post->id,
                    'title' => $post->title,
                    'slug' => $post->slug,
                    'excerpt' => $post->excerpt,
                    'cover_image' => $post->cover_image
                        ? Storage::url($post->cover_image)
                        : null,
                    'published_at' => $post->published_at?->toIso8601String(),
                ];
            }),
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
            'data' => [
                'id' => $post->id,
                'title' => $post->title,
                'slug' => $post->slug,
                'excerpt' => $post->excerpt,
                'content' => $post->content,
                'cover_image' => $post->cover_image
                    ? Storage::url($post->cover_image)
                    : null,
                'published_at' => $post->published_at?->toIso8601String(),
            ],
        ]);
    }
}
