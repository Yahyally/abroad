import React from 'react'
import { FaSchool, FaStethoscope } from 'react-icons/fa'

function ProgramCard({ courseName, Faculty, Years,Level,image,Language }) {
    
  return (
    <div className='group flex flex-col rounded-xl bg-white dark:bg-slate-800 p-0 shadow-card overflow-hidden hover:shadow-md transition-shadow'>
        <div class="w-full h-32 bg-cover bg-center relative" data-alt="Doctors analyzing medical scans">
            <img
            src={image}
            alt={courseName}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div class="absolute bottom-3 left-3 text-white">
                <span class="bg-primary/90 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wide">English Taught</span>
            </div>
        </div>
        <div className='p-4 flex flex-col gap-3'>
            <div className='flex justify-between items-start gap-2'>
                <div className="flex flex-col gap-1">
                    <h3 class="text-slate-900 dark:text-white text-lg font-bold leading-tight group-hover:text-primary transition-colors">
                        {courseName} ({Language})
                    </h3>
                    <p class="text-slate-500 dark:text-slate-400 text-sm font-medium flex items-center gap-1">
                        <FaSchool/>
                                {Faculty}
                    </p>
                    
                <p class="text-slate-600 dark:text-slate-300 text-sm line-clamp-2 leading-relaxed">
                        A comprehensive {Years}-year program focusing on clinical practice, research methodologies, and patient care ethics.
                    </p>
                <div class="flex items-center gap-2 mt-1">
                    <span class="inline-flex items-center rounded-md bg-slate-100 dark:bg-slate-700 px-2 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 ring-1 ring-inset ring-slate-500/10">{Years} Years</span>
                    <span class="inline-flex items-center rounded-md bg-slate-100 dark:bg-slate-700 px-2 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 ring-1 ring-inset ring-slate-500/10">{Level}</span>
                </div>
                </div>
                <div class="h-10 w-10 flex items-center justify-center bg-blue-50 dark:bg-blue-900/30 rounded-full shrink-0 text-primary">
                    <FaStethoscope/>
                </div>
                
            </div>
        </div>
    </div>
  )
}

export default ProgramCard
