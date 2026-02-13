@extends('layout')

@section('content')

    <div class="flex justify-between items-center mb-6">
        <h2 class="text-2xl font-bold text-gray-800">All Posts</h2>
    </div>

    @if ($message = Session::get('success'))
        <div class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span class="block sm:inline">{{ $message }}</span>
        </div>
    @endif

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        @foreach ($posts as $post)
        <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
            <div class="p-6 flex-grow">
                <h3 class="text-xl font-semibold mb-2 text-gray-800">{{ $post->title }}</h3>
                <p class="text-gray-600 line-clamp-3">{{ Str::limit($post->body, 100) }}</p>
            </div>
            <div class="bg-gray-50 px-6 py-4 border-t flex justify-end space-x-2">
                <a href="{{ route('posts.show', $post->id) }}" class="text-blue-600 hover:text-blue-900 font-medium">View</a>
                <a href="{{ route('posts.edit', $post->id) }}" class="text-yellow-600 hover:text-yellow-900 font-medium">Edit</a>
                <form action="{{ route('posts.destroy', $post->id) }}" method="POST" onsubmit="return confirm('Are you sure?');" class="inline">
                    @csrf
                    @method('DELETE')
                    <button type="submit" class="text-red-600 hover:text-red-900 font-medium">Delete</button>
                </form>
            </div>
        </div>
        @endforeach
    </div>

    @if($posts->isEmpty())
        <div class="text-center py-12">
            <p class="text-gray-500 text-lg">No posts found. Start by creating one!</p>
        </div>
    @endif

@endsection
