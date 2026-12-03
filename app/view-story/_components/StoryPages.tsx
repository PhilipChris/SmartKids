import React from 'react'
import { MdPlayCircleFilled } from "react-icons/md";

function StoryPages({storyChapter}:any) {

  const playSpeech=(text:string)=>{
    const synth=window?.speechSynthesis;
    const textToSpeech=new SpeechSynthesisUtterance(text);
    synth.speak(textToSpeech);
  }
  return (
    <div className='h-full min-h-0 flex flex-col'>
        <h2 className='flex shrink-0 items-center justify-between gap-2 text-base sm:text-xl md:text-2xl font-bold text-primary'>
          <span className='break-words'>{storyChapter?.chapter_title}</span>
          <span className='shrink-0 cursor-pointer text-2xl sm:text-3xl' onClick={()=>playSpeech(storyChapter?.chapter_text)}><MdPlayCircleFilled /></span>
        </h2>
        <p className='mt-2 min-h-0 flex-1 overflow-y-auto break-words rounded-lg bg-slate-100 p-3 text-sm leading-5 sm:p-5 sm:text-base sm:leading-6 md:p-6 md:text-lg md:leading-7'>
          {storyChapter?.chapter_text}
        </p>
    </div>
  )
}

export default StoryPages