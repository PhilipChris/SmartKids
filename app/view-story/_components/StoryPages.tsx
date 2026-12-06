import React, { useRef, useState } from 'react'
import { MdPlayCircleFilled } from "react-icons/md";

const STORY_WORD_PATTERN = new RegExp(
  String.raw`^[^\p{L}\p{N}]*([\p{L}\p{N}][\p{L}\p{N}'’-]*)[^\p{L}\p{N}]*$`,
  'u'
);

function StoryPages({storyChapter}:any) {
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [definition, setDefinition] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const requestController = useRef<AbortController | null>(null);

  const playSpeech=(text:string)=>{
    const synth=window?.speechSynthesis;
    const textToSpeech=new SpeechSynthesisUtterance(text);
    synth.speak(textToSpeech);
  }

  const explainWord = async (word: string) => {
    requestController.current?.abort();
    const controller = new AbortController();
    requestController.current = controller;
    setSelectedWord(word);
    setDefinition('');
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/explain-word', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word, context: storyChapter?.chapter_text }),
        signal: controller.signal,
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Could not explain this word. Please try again.');
      }

      setDefinition(result.definition);
    } catch (requestError) {
      if (requestError instanceof Error && requestError.name !== 'AbortError') {
        setError(requestError.message);
      }
    } finally {
      if (!controller.signal.aborted) {
        setIsLoading(false);
      }
    }
  }

  const closeExplanation = () => {
    requestController.current?.abort();
    requestController.current = null;
    setSelectedWord(null);
    setIsLoading(false);
  }

  const storyText = storyChapter?.chapter_text ?? '';
  const textParts = storyText.match(/\s+|[^\s]+/g) ?? [];

  return (
    <div className='h-full min-h-0 flex flex-col'>
        <h2 className='flex shrink-0 items-center justify-between gap-2 text-base sm:text-xl md:text-2xl font-bold text-primary'>
          <span className='break-words'>{storyChapter?.chapter_title}</span>
          <span className='shrink-0 cursor-pointer text-2xl sm:text-3xl' onClick={()=>playSpeech(storyChapter?.chapter_text)}><MdPlayCircleFilled /></span>
        </h2>
        <p className='mt-2 min-h-0 flex-1 overflow-y-auto break-words rounded-lg bg-slate-100 p-3 text-sm leading-5 sm:p-5 sm:text-base sm:leading-6 md:p-6 md:text-lg md:leading-7'>
          {textParts.map((part: string, index: number) => {
            const wordMatch = part.match(STORY_WORD_PATTERN);
            if (!wordMatch) return part;

            const word = wordMatch[1];
            return (
              <span
                key={index}
                role='button'
                tabIndex={0}
                aria-label={`Explain ${word}`}
                title={`Tap to explain "${word}"`}
                className='cursor-pointer rounded-sm decoration-dotted underline underline-offset-2 hover:bg-yellow-100 focus:bg-yellow-100 focus:outline-none'
                onClick={() => explainWord(word)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    explainWord(word);
                  }
                }}
              >
                {part}
              </span>
            );
          })}
        </p>
        {selectedWord && (
          <div
            className='fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4'
            role='presentation'
            onClick={closeExplanation}
          >
            <section
              role='dialog'
              aria-modal='true'
              aria-labelledby='word-explanation-title'
              className='w-full max-w-sm rounded-xl bg-white p-5 shadow-xl'
              onClick={(event) => event.stopPropagation()}
            >
              <div className='flex items-start justify-between gap-4'>
                <h3 id='word-explanation-title' className='text-lg font-bold text-primary'>
                  {selectedWord}
                </h3>
                <button
                  type='button'
                  aria-label='Close explanation'
                  className='rounded px-2 text-xl leading-none text-gray-500 hover:bg-gray-100'
                  onClick={closeExplanation}
                >
                  &times;
                </button>
              </div>
              <p className='mt-3 text-sm leading-6 text-gray-700' aria-live='polite'>
                {isLoading ? 'Finding a simple meaning...' : error || definition}
              </p>
            </section>
          </div>
        )}
    </div>
  )
}

export default StoryPages