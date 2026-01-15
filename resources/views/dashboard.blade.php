<x-app-layout>
    <x-slot name="header">
        <h2 class="font-semibold text-xl text-gray-800 leading-tight">
            {{ __('Dashboard') }}
        </h2>
    </x-slot>

    <div class="py-12">
        <div class="max-w-7xl mx-auto sm:px-6 lg:px-8">
            <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                <div class="p-6 text-gray-900">
                    {{ __("You're logged in!") }}
                </div>
            </div>
        </div>

        {{-- ===== Cue Test ===== --}}
        <div class="max-w-7xl mx-auto sm:px-6 lg:px-8 mt-6 space-y-4">
            <h2 class="text-lg font-semibold">Cue Test</h2>

            {{-- 字幕表示エリア（受信した字幕をここに出す） --}}
            <div class="bg-white shadow-sm sm:rounded-lg p-4">
                <div class="text-sm text-gray-600 mb-2">Subtitle Preview</div>

                <div id="subtitle-bar"
                     class="hidden w-full rounded-lg bg-gray-900 text-white px-4 py-3">
                    <div id="subtitle-text" class="text-lg font-semibold"></div>
                </div>

                <div class="text-xs text-gray-500 mt-2">
                    ※ 受信した字幕はここに表示され、数秒後に消えます
                </div>
            </div>

            {{-- ボタン --}}
            <div class="flex flex-wrap gap-3">
                <button type="button"
                        class="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                        data-show-id="1"
                        data-cue-type="subtitle"
                        data-cue-payload='{"text":"こんにちは、テスト字幕です","durationMs":3000}'>
                    字幕を送る
                </button>

                <button type="button"
                        class="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                        data-show-id="1"
                        data-cue-type="se"
                        data-cue-payload='{"se":"applause"}'>
                    SE(applause) を送る
                </button>
            </div>
        </div>
    </div>
</x-app-layout>
