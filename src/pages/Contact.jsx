import React from 'react'
import { FaArrowDown, FaArrowLeft, FaMailBulk, FaMap, FaPhone, FaStopwatch, FaVoicemail, FaWhatsapp } from 'react-icons/fa'

function Contact() {
  return (
    <>
    <div className="relative flex items-center h-12 px-4">
      {/* Back icon (left) */}
      <FaArrowLeft className="text-black text-lg cursor-pointer" />

      {/* Centered title */}
      <p className="absolute left-1/2 -translate-x-1/2 text-black font-semibold">
        Contact Us
      </p>
    </div>
    <main className='flex-1 flex flex-col pb-8'>
        <div class="px-4 pt-6 pb-2">
            <h1 class="text-[#0d121b] dark:text-black tracking-tight text-[32px] font-bold leading-tight text-left">Get in Touch</h1>
            <p class="text-[#4b5563] dark:text-black text-base font-normal leading-normal pt-2">
                Have questions about studying in Turkey? Fill out the form below or contact a specific department directly.
            </p>
        </div>
        <div className='flex gap-3 px-4 py-4 overflow-x-auto no-scrollbar snap-x'>
        <div className='flex-none w-40 snap-start flex flex-col gap-3 rounded-xl border  bg-white dark:bg-white p-4 items-start shadow-sm active:scale-95 transition-transform duration-100'>
                <div className='rounded-full bg-primary/10 p-2 text-primary flex items-center justify-center'>
                <FaPhone size={24}/>
                </div>
                <div>
                    <h2 class="text-[#0d121b] dark:text-black text-sm font-bold leading-tight">Call Admissions</h2>
                    <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">+90 506 866 80 78</p>
                </div>  
        </div>
        <div className='flex-none w-40 snap-start flex flex-col gap-3 rounded-xl border  bg-white dark:bg-white p-4 items-start shadow-sm active:scale-95 transition-transform duration-100'>
                <div className='rounded-full bg-primary/10 p-2 text-primary flex items-center justify-center'>
                <FaWhatsapp size={24}/>
                </div>
                <div>
                    <h2 class="text-[#0d121b] dark:text-black text-sm font-bold leading-tight">Whatsapp</h2>
                    <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">Chat Now</p>
                </div>  
        </div>
        <div className='flex-none w-40 snap-start flex flex-col gap-3 rounded-xl border  bg-white dark:bg-white p-4 items-start shadow-sm active:scale-95 transition-transform duration-100'>
                <div className='rounded-full bg-primary/10 p-2 text-primary flex items-center justify-center'>
                <FaVoicemail size={24}/>
                </div>
                <div>
                    <h2 class="text-[#0d121b] dark:text-black text-sm font-bold leading-tight">Email</h2>
                    <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">yahyally18@gmail.com</p>
                </div>  
        </div>
        </div>
        <hr class="border-[#e5e7eb] dark:border-[#1f2937] my-2 mx-4"/>

        <div className='px-4 py-4 space-y-4'>
            <h3 class="text-lg font-bold text-[#0d121b] dark:text-black">Send a Message</h3>
            <label class="flex flex-col w-full">
                <span class="text-[#0d121b] dark:text-black text-sm font-medium leading-normal pb-1.5">Full Name</span>
                <input class="form-input flex w-full min-w-0 resize-none overflow-hidden rounded-lg text-[#0d121b] dark:text-white dark:bg-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#cfd7e7] dark:border-[#374151] bg-white h-12 placeholder:text-[#9ca3af] px-4 text-base font-normal leading-normal transition-all" placeholder="Enter your full name" type="text"/>
            </label>
            <label class="flex flex-col w-full">
                <span class="text-[#0d121b] dark:text-black text-sm font-medium leading-normal pb-1.5">Email Address</span>
                <input class="form-input flex w-full min-w-0 resize-none overflow-hidden rounded-lg text-[#0d121b] dark:text-white dark:bg-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#cfd7e7] dark:border-[#374151] bg-white h-12 placeholder:text-[#9ca3af] px-4 text-base font-normal leading-normal transition-all" placeholder="you@example.com" type="email"/>
            </label>
            <label class="flex flex-col w-full">
                <span class="text-[#0d121b] dark:text-black text-sm font-medium leading-normal pb-1.5">Your Message</span>
                <textarea class="form-textarea flex w-full min-w-0 resize-none rounded-lg text-[#0d121b] dark:text-white dark:bg-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#cfd7e7] dark:border-[#374151] bg-white min-h-[120px] placeholder:text-[#9ca3af] p-4 text-base font-normal leading-normal transition-all" placeholder="How can we help you?"></textarea>
            </label>
            <button class="w-full rounded-xl bg-primary py-3.5 text-center text-white font-bold text-base shadow-lg shadow-blue-500/30 active:scale-[0.98] transition-all hover:bg-blue-600">
                Send Message
            </button>
        </div>
        <div class="mt-4 px-4 space-y-4">
            <h3 class="text-lg font-bold text-[#0d121b] dark:text-black">Department Directory</h3>
            <div class="rounded-xl border  bg-white dark:bg-white overflow-hidden">
                <div class="p-4 border-b border-[#f3f4f6] dark:border-[#374151] flex justify-between items-center bg-gray-50 dark:bg-white">
                    <h4 class="font-semibold text-black dark:text-black">Admissions Office</h4>
                    <span class="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full dark:bg-green-900/30 dark:text-black">Open Now</span>
                </div>
                <div class="p-4 space-y-3">
                    <div class="flex items-center gap-3 text-black">
                        <FaVoicemail/>
                        <span class="text-sm text-black dark:text-black">zakariahajihaji@gmail.com</span>
                    </div>
                    <div class="flex items-center gap-3 text-black">
                        <FaPhone/>
                        <span class="text-sm text-black dark:text-black">+90 506 866 80 78</span>
                    </div>
                </div>
            </div>

            <div class="rounded-xl border  bg-white dark:bg-white overflow-hidden">
                <div class="p-4 border-b border-[#f3f4f6] dark:border-[#374151] flex justify-between items-center bg-gray-50 dark:bg-white">
                    <h4 class="font-semibold text-black dark:text-black">International Student Office</h4>
                </div>
                <div class="p-4 space-y-3">
                    <div class="flex items-center gap-3 text-black">
                        <FaVoicemail/>
                        <span class="text-sm text-black dark:text-black">yahyally18@gmail.com</span>
                    </div>
                    <div class="flex items-center gap-3 text-black">
                        <FaPhone/>
                        <span class="text-sm text-black dark:text-black">+90 551 839 35 78</span>
                    </div>
                </div>
            </div>
        </div>
        <div class="mt-8 px-4 pb-24">
            <h3 class="text-lg font-bold text-[#0d121b] dark:text-black mb-3">Visit Us</h3>
            <div class="rounded-xl overflow-hidden border border-[#cfd7e7] dark:border-[#374151] bg-white dark:bg-white">
                <div class="relative h-40 w-full bg-white">
                    <div class="absolute inset-0 flex items-center justify-center">
                        <button class="bg-white/90 dark:bg-black/80 backdrop-blur px-4 py-2 rounded-full shadow-lg flex items-center gap-2 text-sm font-medium text-[#0d121b] dark:text-white hover:bg-white transition-colors">
                            <FaMap/>
                            Open in Maps
                        </button>
                    </div>
                </div>
                <div class="p-4">
                    <p class="text-[#0d121b] dark:text-black font-medium">Gümüşhane, Türkiye</p>
                    <p class="text-gray-500 dark:text-black text-sm mt-1 leading-relaxed">
                                                Merkez, HassanBey<br/>
                                                29010 Harşit /Gümüşhane, Turkey
                                            </p>
                    <div class="mt-3 flex items-center gap-2 text-xs text-black">
                        <FaStopwatch/>
                        <span>Local time: 14:30 (GMT+3)</span>
                    </div>
                </div>
            </div>
        </div>
        
    </main>
    
    </>
  )
}


export default Contact
