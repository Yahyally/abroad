import React from 'react'
import bg from '../assets/bg.png'

function Hero() {
  return (
    <>
    <div class="p-4 @container">
        <div class="flex flex-col items-stretch justify-start rounded-xl overflow-hidden shadow-lg bg-white dark:bg-white transition-colors">
            <div class="w-full relative h-64 bg-slate-200 dark:bg-slate-700">
                <div class="absolute inset-0 bg-cover bg-center" data-alt="University campus overlooking the Bosphorus bridge at sunset" 
                >
                <img src={bg} alt="" /> 
                </div>
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div class="absolute bottom-4 left-4 right-4 text-white">
                    <span class="inline-block px-2 py-1 mb-2 text-xs font-semibold bg-primary rounded-md text-white">Fall 2024</span>
                    <h2 class="text-2xl font-bold leading-tight drop-shadow-md">Discover Your Future in Türkey</h2>
                </div>
            </div>
            <div class="flex w-full flex-col items-stretch justify-center gap-1 p-4">
                <p class="text-black dark:text-black text-sm font-normal leading-normal mb-3">
                    World-class education meets rich history. Experience a multicultural campus life in the heart of Türkey.
                </p>
                <button class="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold hover:bg-blue/90 transition-colors">
                    Explore Programs
                </button>
            </div>
        </div>
    </div>
      
    </>
  )
}

export default Hero
