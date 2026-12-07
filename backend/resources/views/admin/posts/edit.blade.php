<x-admin-layout title="Editar Post">

    <form method="POST" action="{{ route('admin.posts.update', $post) }}" enctype="multipart/form-data" class="space-y-6">
        @csrf
        @method('PUT')

        <div>
            <label for="title" class="block text-sm font-medium text-zinc-400 mb-1">
                Título
            </label>
            <input
                id="title"
                name="title"
                type="text"
                required
                class="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value="{{ old('title', $post->title) }}"
            />
            @error('title')
                <p class="mt-1 text-xs text-red-400">{{ $message }}</p>
            @enderror
        </div>

        <div>
            <label for="excerpt" class="block text-sm font-medium text-zinc-400 mb-1">
                Resumo (excerto)
            </label>
            <textarea
                id="excerpt"
                name="excerpt"
                rows="3"
                class="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >{{ old('excerpt', $post->excerpt) }}</textarea>
            @error('excerpt')
                <p class="mt-1 text-xs text-red-400">{{ $message }}</p>
            @enderror
        </div>

        <div>
            <label for="content" class="block text-sm font-medium text-zinc-400 mb-1">
                Conteúdo
            </label>
            <textarea
                id="content"
                name="content"
                rows="12"
                required
                class="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-zinc-100 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >{{ old('content', $post->content) }}</textarea>
            @error('content')
                <p class="mt-1 text-xs text-red-400">{{ $message }}</p>
            @enderror
        </div>

        <div>
            <label class="block text-sm font-medium text-zinc-400 mb-1">
                Imagem de capa atual
            </label>
            @if ($post->cover_image)
                <div class="mb-4">
                    <img
                        src="{{ Storage::url($post->cover_image) }}"
                        alt="{{ $post->title }}"
                        class="max-w-md max-h-48 object-cover rounded-lg border border-zinc-700"
                    />
                </div>
            @endif
            <label for="cover_image" class="block text-sm font-medium text-zinc-400 mb-1">
                Substituir imagem de capa
            </label>
            <input
                id="cover_image"
                name="cover_image"
                type="file"
                accept="image/*"
                class="w-full text-zinc-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-500"
            />
            @error('cover_image')
                <p class="mt-1 text-xs text-red-400">{{ $message }}</p>
            @enderror
        </div>

        <div class="flex items-center gap-3">
            <input type="hidden" name="published" value="0" />
            <input
                id="published"
                name="published"
                type="checkbox"
                value="1"
                class="w-5 h-5 rounded bg-zinc-900 border-zinc-700 focus:ring-blue-500"
                {{ old('published', $post->published) ? 'checked' : '' }}
            />
            <label for="published" class="text-sm text-zinc-300">
                Publicado
            </label>
        </div>

        <button
            type="submit"
            class="w-full px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg transition-colors"
        >
            Salvar Alterações
        </button>

        <a
            href="{{ route('admin.posts.index') }}"
            class="block text-center text-sm text-zinc-400 hover:text-zinc-200"
        >
            Voltar para a lista
        </a>
    </form>

</x-admin-layout>
