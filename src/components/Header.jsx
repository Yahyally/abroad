import React from 'react'
import { FaBars, FaBeer, FaSearch } from "react-icons/fa";
function Header() {
  return (
    <>
    <div class="sticky top-0 z-50 flex items-center bg-background-light dark:bg-background-light backdrop-blur-sm p-4 border-b border-slate-200 dark:border-slate-800 justify-between transition-colors">
        <div class="text-slate-900 dark:text-black flex size-12 shrink-0 items-center justify-start cursor-pointer">
            <FaBars />
        </div>
        <h2 class="text-slate-900 dark:text-black text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Istanbul Global Uni</h2>
        <div class="flex w-12 items-center justify-end">
            <button class="flex size-12 cursor-pointer items-center justify-center rounded-lg bg-transparent text-slate-900 dark:text-black p-0">
                <FaSearch />
            </button>
        </div>
    </div>
    
      
    </>
  )
}

export default Header
