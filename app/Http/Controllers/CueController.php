<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Events\CueFired;

class CueController extends Controller
{
    public function fire(Request $request, int $show)
    {
        $validated = $request->validate([
            'type' => ['required', 'string', 'in:subtitle,se,scene,effect'],
            'payload' => ['nullable', 'array'],

            // typeごとの payload を最低限縛る（任意）
            'payload.text' => ['nullable', 'string', 'max:200'],
            'payload.se' => ['nullable', 'string', 'max:100'],
            'payload.sceneId' => ['nullable', 'string', 'max:100'],
            'payload.name' => ['nullable', 'string', 'max:100'],
            'payload.durationMs' => ['nullable', 'integer', 'min:0', 'max:600000'],
        ]);


        event(new \App\Events\CueFired(
            type: $validated['type'],
            payload: $validated['payload'] ?? [],
            showId: $show, // ルートパラメータ
        ));


        return response()->json(['ok' => true]);
    }
}
