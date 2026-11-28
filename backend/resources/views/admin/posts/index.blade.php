<x-admin-layout title="Gerenciar Posts">

    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
            <h2 class="text-2xl font-bold">Posts</h2>
            <p class="text-zinc-400 text-sm">Gerencie os posts do blog do portfolio.</p>
        </div>

        <a
            href="{{ route('admin.posts.create') }}"
            class="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors"
        >
            + Novo Post
        </a>
    </div>

    <div class="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        <table class="w-full text-left">
            <thead class="bg-zinc-800/50">
                <tr>
                    <th class="px-6 py-4 text-xs font-semibold text-zinc-400 uppercase">Imagem</th>
                    <th class="px-6 py-4 text-xs font-semibold text-zinc-400 uppercase">Título</th>
                    <th class="px-6 py-4 text-xs font-semibold text-zinc-400 uppercase">Status</th>
                    <th class="px-6 py-4 text-xs font-semibold text-zinc-400 uppercase">Criado em</th>
                    <th class="px-6 py-4 text-xs font-semibold text-zinc-400 uppercase text-right">Ações</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-zinc-800">
                @forelse ($posts as $post)
                    <tr class="hover:bg-zinc-800/30 transition-colors">
                        <td class="px-6 py-4">
                            @if ($post->cover_image)
                                <img
                                    src="{{ Storage::url($post->cover_image) }}"
                                    alt="{{ $post->title }}"
                                    class="w-12 h-12 object-cover rounded-md border border-zinc-700"
                                >
                            @else
                                <div class="w-12 h-12 rounded-md bg-zinc-800 border border-zinc-700 flex items-center justify-center">
                                    <span class="text-[10px] text-zinc-500">sem img</span>
                                </div>
                            @endif
                        </td>
                        <td class="px-6 py-4">
                            <div class="font-medium text-zinc-200">{{ $post->title }}</div>
                            <div class="text-xs text-zinc-500">{{ $post->slug }}</div>
                        </td>
                        <td class="px-6 py-4">
                            <span
                                class="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium
                                {{ $post->published ? 'bg-green-500/10 text-green-400' : 'bg-zinc-700 text-zinc-400' }}"
                            >
                                {{ $post->published ? 'Publicado' : 'Rascunho' }}
                            </span>
                        </td>
                        <td class="px-6 py-4 text-zinc-400 text-sm">
                            {{ $post->created_at->format('d/m/Y H:i') }}
                        </td>
                        <td class="px-6 py-4 text-right">
                            <a
                                href="{{ route('admin.posts.edit', $post) }}"
                                class="text-sm text-blue-400 hover:text-blue-300 mr-3"
                            >
                                Editar
                            </a>
                            <form
                                method="POST"
                                action="{{ route('admin.posts.destroy', $post) }}"
                                class="inline-block"
                                onsubmit="return confirm('Tem certeza que deseja excluir este post?')"
                            >
                                @csrf
                                @method('DELETE')
                                <button type="submit" class="text-sm text-red-400 hover:text-red-300">
                                    Excluir
                                </button>
                            </form>
                        </td>
                    </tr>
                @empty
                    <tr>
                        <td colspan="5" class="px-6 py-8 text-center text-zinc-500">
                            Nenhum post encontrado.
                        </td>
                    </tr>
                @endforelse
            </tbody>
        </table>
    </div>

    {{ $posts->links() }}

</x-admin-layout>
