<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class PostController extends Controller
{
    public function index()
    {
        $posts = Post::orderByDesc('created_at')->paginate(15);

        return view('admin.posts.index', compact('posts'));
    }

    public function create()
    {
        return view('admin.posts.create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'excerpt' => 'nullable|string|max:500',
            'content' => 'required|string',
            'cover_image' => 'nullable|image|max:2048',
            'published' => 'boolean',
            'published_at' => 'nullable|date',
        ]);

        $data = [
            'title' => $validated['title'],
            'slug' => $this->generateUniqueSlug($validated['title']),
            'excerpt' => $validated['excerpt'] ?? '',
            'content' => $validated['content'],
            'published' => $request->boolean('published', false),
        ];

        if ($request->hasFile('cover_image')) {
            $path = $request->file('cover_image')->store('posts', 'public');
            $data['cover_image'] = $path;
        }

        if ($data['published'] && empty($validated['published_at'])) {
            $data['published_at'] = now();
        } elseif (isset($validated['published_at'])) {
            $data['published_at'] = $validated['published_at'];
        }

        Post::create($data);

        return redirect()->route('admin.posts.index')
            ->with('success', 'Post criado com sucesso.');
    }

    public function edit(Post $post)
    {
        return view('admin.posts.edit', compact('post'));
    }

    public function update(Request $request, Post $post)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'excerpt' => 'nullable|string|max:500',
            'content' => 'required|string',
            'cover_image' => 'nullable|image|max:2048',
            'published' => 'boolean',
            'published_at' => 'nullable|date',
        ]);

        $data = [
            'title' => $validated['title'],
            'slug' => $this->generateUniqueSlug($validated['title'], $post),
            'excerpt' => $validated['excerpt'] ?? '',
            'content' => $validated['content'],
            'published' => $request->boolean('published', false),
        ];

        if ($request->hasFile('cover_image')) {
            if ($post->cover_image) {
                Storage::disk('public')->delete($post->cover_image);
            }
            $path = $request->file('cover_image')->store('posts', 'public');
            $data['cover_image'] = $path;
        }

        if ($data['published'] && empty($post->published_at)) {
            $data['published_at'] = now();
        } elseif (isset($validated['published_at'])) {
            $data['published_at'] = $validated['published_at'];
        } elseif (!$data['published']) {
            $data['published_at'] = null;
        }

        $post->update($data);

        return redirect()->route('admin.posts.index')
            ->with('success', 'Post atualizado com sucesso.');
    }

    public function destroy(Post $post)
    {
        if ($post->cover_image) {
            Storage::disk('public')->delete($post->cover_image);
        }

        $post->delete();

        return redirect()->route('admin.posts.index')
            ->with('success', 'Post excluído com sucesso.');
    }

    /**
     * Gera um slug único, adicionando sufixo numérico se já existir.
     *
     * @param  string  $title
     * @param  \App\Models\Post|null  $exclude
     * @return string
     */
    private function generateUniqueSlug(string $title, ?Post $exclude = null): string
    {
        $base = Str::slug($title);
        $slug = $base;
        $count = 1;

        while (true) {
            $query = Post::withoutGlobalScopes()->where('slug', $slug);

            if ($exclude) {
                $query->where('id', '!=', $exclude->id);
            }

            if (!$query->exists()) {
                break;
            }

            $slug = $base . '-' . ++$count;
        }

        return $slug;
    }
}
