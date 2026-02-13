@extends('layout')

@section('content')

    <div class="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
        <div class="bg-gray-100 px-6 py-4 border-b flex justify-between items-center">
            <h2 class="text-2xl font-bold text-gray-800">{{ $post->title }}</h2>
            <a class="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded text-sm" href="{{ route('posts.index') }}"> Back</a>
        </div>

        <div class="p-6">
            <div class="text-gray-700 text-lg leading-relaxed mb-6">
                {{ $post->body }}
            </div>

            <div class="text-xs text-gray-500">
                Posted on {{ $post->created_at->format('F d, Y') }}
            </div>
        </div>

        <div class="bg-gray-50 px-6 py-4 border-t flex space-x-4">
             <a href="{{ route('posts.edit', $post->id) }}" class="text-yellow-600 hover:text-yellow-900 font-bold">Edit Post</a>
        </div>
    </div>

@endsection
