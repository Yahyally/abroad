import React from 'react'
import {  FaArrowLeft, FaCalendar, FaFilter, FaSchool, FaSearch, FaStethoscope} from 'react-icons/fa'


function Admission() {
  return (
    <>
      <div className="relative flex items-center h-12 px-4">
                {/* Back icon (left) */}
                <FaArrowLeft className="text-black text-lg cursor-pointer" />
          
                {/* Centered title */}
                <p className="absolute left-1/2 -translate-x-1/2 text-black font-semibold">
                  Admission Page
                </p>
      </div>
      <div className='p-4'>
        <div className='relative bg-cover bg-center flex flex-col items-stretch justify-end rounded-xl overflow-hidden shadow-lg h-[400px]'>
          <div className="flex w-full flex-col gap-4 p-6 z-10">
            <div className="flex flex-col gap-2">
              <span class="inline-block px-3 py-1 bg-primary/90 text-black text-xs font-bold rounded-full w-fit">2024-2025 Intake</span>
                  <h1 class="text-black tracking-tight text-3xl font-bold leading-tight drop-shadow-sm">International Admissions</h1>
                  <p class="text-black text-base font-medium leading-relaxed max-w-[90%]">Your journey to Turkey starts here. Apply today to join our diverse academic community.</p>
            </div>
          </div>
        </div>
      </div>
      <div class="px-4 py-2 sticky top-[60px] z-40 bg-background-light dark:bg-white">
        <div class="flex h-12 w-full items-center justify-center rounded-xl bg-slate-200 dark:bg-slate-800 p-1">
          <label class="flex cursor-pointer h-full flex-1 items-center justify-center overflow-hidden rounded-lg px-2 has-[:checked]:bg-white dark:has-[:checked]:bg-slate-700 has-[:checked]:shadow-sm has-[:checked]:text-primary text-slate-500 dark:text-slate-400 text-sm font-bold transition-all">
            <span class="truncate">Undergraduate</span>
            <input checked="" class="invisible w-0 absolute" name="admission_type" type="radio" value="Undergraduate"/>
          </label>
          <label class="flex cursor-pointer h-full flex-1 items-center justify-center overflow-hidden rounded-lg px-2 has-[:checked]:bg-white dark:has-[:checked]:bg-slate-700 has-[:checked]:shadow-sm has-[:checked]:text-primary text-slate-500 dark:text-slate-400 text-sm font-bold transition-all">
            <span class="truncate">Graduate</span>
            <input class="invisible w-0 absolute" name="admission_type" type="radio" value="Graduate"/>
          </label>
        </div>
      </div>

      <div className="py-4">
        <div className="flex items-center justify-between px-4 pb-3">
          <h2 class="text-black dark:text-black tracking-tight text-xl font-bold leading-tight">Important Dates</h2>
          <FaCalendar color='black' size={24}/>
        </div>
        <div className='flex overflow-x-auto no-scrollbar gap-4 px-4 pb-4'>
          

        </div>
      </div>
    </>
  )
}

export default Admission
