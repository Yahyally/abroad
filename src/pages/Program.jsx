import React from "react";
import {  FaArrowLeft, FaFilter, FaSchool, FaSearch, FaStethoscope} from 'react-icons/fa'
import ProgramCard from "../components/ProgramCard";
import Data from '../data.json'

function Program() {
  console.log()
  return (
    <>
       <div className="relative flex items-center h-12 px-4">
            {/* Back icon (left) */}
            <FaArrowLeft className="text-black text-lg cursor-pointer" />
      
            {/* Centered title */}
            <p className="absolute left-1/2 -translate-x-1/2 text-black font-semibold">
              Explore Program
            </p>
        </div>
        <div className="px-4 py-2">
          <label className="flex flex-col h-12 w-full">
          <div className="flex w-full flex-1 items-stretch rounded-xl h-full shadow-sm">
            <div className="text-primary flex bg-white dark:bg-white items-center justify-center pl-4 rounded-l-xl border border-r-0 border-slate-200 dark:border-slate-700">
              <FaSearch/>
            </div>
            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl rounded-l-none text-slate-900 dark:text-white focus:outline-0 focus:ring-0 bg-white dark:bg-white border border-l-0 border-slate-200 dark:border-slate-700 placeholder:text-slate-400 px-3 pl-2 text-base font-normal leading-normal" placeholder="Search for a Course..." value=""/>
          </div>
          </label>
        </div>
        <div className="flex gap-2 px-4 py-3 overflow-x-auto no-scrollbar mask-gradient-right">
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-primary text-white px-5 shadow-sm shadow-primary/20 whitespace-nowrap transition-colors">
            <span className="text-sm font-medium leading-normal">All</span>
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-white  dark:border-slate-700 hover:border-primary/50 px-4 whitespace-nowrap transition-colors">
            <span className="text-slate-600 dark:text-black text-sm font-medium leading-normal">Bachelor's</span>
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-white  dark:border-slate-700 hover:border-primary/50 px-4 whitespace-nowrap transition-colors">
            <span className="text-slate-600 dark:text-black text-sm font-medium leading-normal">Master's</span>
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-white  dark:border-slate-700 hover:border-primary/50 px-4 whitespace-nowrap transition-colors">
            <span className="text-slate-600 dark:text-black text-sm font-medium leading-normal">PhD</span>
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-white  dark:border-slate-700 hover:border-primary/50 px-4 whitespace-nowrap transition-colors">
          <span className="text-slate-600 dark:text-black text-sm font-medium leading-normal">Courses</span>
          </button>
        </div>

        <main className="flex flex-col gap-4 p-4 pt-2">
          <div className="flex items-center justify-between">
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Showing 24 Programs</p>
            <button className="flex items-center gap-1 text-primary text-sm font-medium">
            <FaFilter/>
                Filter
            </button>
          </div>

          {Data.slice(0, 4).map((item) => (
            
                      <ProgramCard
                        key={item.id}
                        courseName={item.courseName}
                        image={item.image}
                        Faculty={item.Faculty}
                        Years={item.Years}
                        Level={item.Level}
                        Language={item.Language}
                        // Consider also passing: id={item.id}  → so card can link to /perfume/:id
                      />
                    ))}
          

        </main>
    </>
  );
}

export default Program;
