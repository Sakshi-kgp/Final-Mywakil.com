// import React from 'react'

// import Box1 from './box/Box1'
// function Home() {
//   return (
//     <> 
//     <div className=' p-2 flex flex-col bg-[#080c13]'>
//      <div>
//       <h1 className=' text-2xl font-weight: 600 text-[#FFFAFA] md:text-5xl md:font-weight: 1000'>Most trusted affordable platform for </h1> <span className='text-[#2563EB] md:text-5xl text-2xl font-weight: 600'>legal purposes</span> 
//       </div>
//       <div>
//  <p className='text-xl font-weight: 400 bg-[#B8D2FC] text-[#1E293B] md:text-4xl box-border flex  align-middle w-fit h-fit rounded-[14px] p-1 md:mt-4'> First urgent consultation at just  ₹ 99/-</p>
//       </div>
//      <div className=' text-xl flex flex-row justify-stretch md:text-3xl md:mt-4'>
//       <p className='p-2 text-[#1E293B] bg-[#B8D2FC] rounded-[8px] w-fit h-fit m-2'>Affordable</p>
//       <p className='p-2 text-[#1E293B] bg-[#B8D2FC] rounded-[8px] w-fit h-fit m-2'>Trusted</p>
//       <p className='p-2 text-[#1E293B] bg-[#B8D2FC] rounded-[8px] w-fit h-fit m-2'>Convenient</p>
//      </div>
//     <div className='flex flex-col md:flex-row text-white'>
//       <div className='p-1'>Consult On |</div>
//       <div className='flex flex-row'>
//       <p className='p-1'>Divorse</p>
//       <p className='p-1'>Criminal</p>
//       <p className='p-1'>Civil</p>
//       <p className='p-1'>Consumer Protection</p>
//       </div>
      
//     </div>

//      </div>
//      <Box1/>
//      </>
//   )
// }

// export default Home

import React from 'react';
import Box1 from './box/Box1';
import { Link } from 'react-router-dom';
function Home() {
  return (
    <>
      <div className="p-3 sm:p-4 md:p-6 lg:p-8 xl:p-10 flex flex-col bg-gradient-to-br from-[#080c13] to-[#0f172a]">
        {/* Hero Section */}
        <div className="mb-4 sm:mb-6 md:mb-8 lg:mb-10 text-center sm:text-left">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold md:font-black text-[#FFFAFA] leading-tight tracking-wide max-w-none sm:max-w-2xl md:max-w-4xl lg:max-w-5xl xl:max-w-6xl mx-auto sm:mx-0">
            Most trusted affordable platform for{' '}
            <span className="text-[#2563EB] font-extrabold block sm:inline">legal purposes</span>
          </h1>
        </div>

        {/* Pricing Banner */}
        <div className="mb-4 sm:mb-6 md:mb-8 flex justify-center sm:justify-start">
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl font-semibold bg-gradient-to-r from-[#B8D2FC] to-[#93C5FD] text-[#1E293B] inline-block rounded-xl sm:rounded-2xl py-2 sm:py-3 md:py-4 px-3 sm:px-4 md:px-6 lg:px-8 shadow-lg border border-[#60A5FA]/20 text-center">
           <Link to='/consultation'> First urgent consultation at just ₹ 99/-</Link>
          </p>
        </div>

        {/* Feature Tags */}
        <div className="mb-6 sm:mb-8 md:mb-10">
          <div className="flex  sm:flex-row justify-center sm:justify-start lg:justify-center gap-2 sm:gap-3 md:gap-4 lg:gap-6 items-center">
            <p className="w-fit py-2 sm:py-3 md:py-4 px-4 sm:px-5 md:px-6 lg:px-8 text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl text-[#1E293B] bg-gradient-to-r from-[#B8D2FC] to-[#93C5FD] rounded-lg sm:rounded-xl md:rounded-2xl  sm:w-fit h-fit shadow-md border border-[#60A5FA]/30 font-semibold transform transition-transform hover:scale-105 text-center">
              Affordable
            </p>
            <p className="w-fit py-2 sm:py-3 md:py-4 px-4 sm:px-5 md:px-6 lg:px-8 text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl text-[#1E293B] bg-gradient-to-r from-[#B8D2FC] to-[#93C5FD] rounded-lg sm:rounded-xl md:rounded-2xl  sm:w-fit h-fit shadow-md border border-[#60A5FA]/30 font-semibold transform transition-transform hover:scale-105 text-center">
              Trusted
            </p>
            <p className="w-fit py-2 sm:py-3 md:py-4 px-4 sm:px-5 md:px-6 lg:px-8 text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl text-[#1E293B] bg-gradient-to-r from-[#B8D2FC] to-[#93C5FD] rounded-lg sm:rounded-xl md:rounded-2xl  sm:w-fit h-fit shadow-md border border-[#60A5FA]/30 font-semibold transform transition-transform hover:scale-105 text-center">
              Convenient
            </p>
          </div>
        </div>

        {/* Practice Areas */}
        <div className="bg-[#1E293B]/30 rounded-lg sm:rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-6 lg:p-8 border border-[#334155]/50 backdrop-blur-sm max-w-full overflow-hidden">
          <div className="flex  sm:flex-row text-white gap-2 sm:gap-4 md:gap-6">
            <div className="py-2 px-1 font-bold text-[#B8D2FC] text-base sm:text-lg md:text-xl lg:text-2xl text-center sm:text-left whitespace-nowrap">
              Consult On |
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-4 md:gap-6 lg:gap-8 items-center justify-center sm:justify-start">
              <p className="py-2 px-1 font-medium hover:text-[#B8D2FC] transition-colors cursor-pointer text-sm sm:text-base md:text-lg lg:text-xl text-center sm:text-left">
                Divorce
              </p>
              <p className="py-2 px-1 font-medium hover:text-[#B8D2FC] transition-colors cursor-pointer text-sm sm:text-base md:text-lg lg:text-xl text-center sm:text-left">
                Criminal
              </p>
              <p className="py-2 px-1 font-medium hover:text-[#B8D2FC] transition-colors cursor-pointer text-sm sm:text-base md:text-lg lg:text-xl text-center sm:text-left">
                Civil
              </p>
              <p className="py-2 px-1 font-medium hover:text-[#B8D2FC] transition-colors cursor-pointer text-sm sm:text-base md:text-lg lg:text-xl text-center sm:text-left">
                Consumer Protection
              </p>
            </div>
          </div>
        </div>
      </div>
      <Box1 />
    </>
  );
}

export default Home;
