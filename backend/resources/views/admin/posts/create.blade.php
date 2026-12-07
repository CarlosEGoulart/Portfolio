<x-admin-layout title="Novo Post">

    <form method="POST" action="{{ route('admin.posts.store') }}" enctype="multipart/form-data" class="space-y-6">
        @csrf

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
                placeholder="Ex: Meu primeiro post no blog"
                value="{{ old('title') }}"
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
                placeholder="Resumo curto do post para exibir na listagem..."
            >{{ old('excerpt') }}</textarea>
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
                placeholder="Escreva o conteúdo completo do post aqui (Markdown suportado)..."
            >{{ old('content') }}</textarea>
            @error('content')
                <p class="mt-1 text-xs text-red-400">{{ $message }}</p>
            @enderror
        </div>

        <div>
            <label for="cover_image" class="block text-sm font-medium text-zinc-400 mb-1">
                Imagem de capa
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
                {{ old('published', true) ? 'checked' : '' }}
            />
            <label for="published" class="text-sm text-zinc-300">
                Publicar imediatamente
            </label>
        </div>

        <button
            type="submit"
            class="w-full px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg transition-colors"
        >
            Criar Post
        </button>

        <a
            href="{{ route('admin.posts.index') }}"
            class="block text-center text-sm text-zinc-400 hover:text-zinc-200"
        >
            Voltar para a lista
        </a>
    </form>

</x-admin-layout>
