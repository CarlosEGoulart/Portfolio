<?php

namespace Tests\Feature\Api;

use App\Models\Post;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PostsTest extends TestCase
{
    use RefreshDatabase;

    public function test_index_returns_only_published_posts(): void
    {
        Post::create([
            'title' => 'Post publicado',
            'content' => 'Conteúdo do post publicado.',
            'published' => true,
            'published_at' => now(),
        ]);

        Post::create([
            'title' => 'Rascunho',
            'content' => 'Conteúdo do rascunho.',
            'published' => false,
        ]);

        $response = $this->getJson('/api/posts');

        $response->assertOk()
            ->assertJsonStructure(['data' => [['id', 'title', 'slug', 'excerpt', 'cover_image', 'published_at']]])
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.title', 'Post publicado');
    }

    public function test_show_returns_post_by_slug(): void
    {
        $post = Post::create([
            'title' => 'Post publicado',
            'content' => 'Conteúdo do post publicado.',
            'published' => true,
            'published_at' => now(),
        ]);

        $response = $this->getJson('/api/posts/'.$post->slug);

        $response->assertOk()
            ->assertJsonPath('data.title', 'Post publicado')
            ->assertJsonPath('data.content', 'Conteúdo do post publicado.');
    }

    public function test_show_returns_404_for_unknown_slug(): void
    {
        $response = $this->getJson('/api/posts/nao-existe');

        $response->assertNotFound();
    }
}
