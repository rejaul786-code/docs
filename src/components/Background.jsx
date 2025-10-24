import React from 'react'

function Background() {
  return (
    <div className='fixed z-2 w-full h-screen'>
        <div className='absolute top-[5%] w-full py-2 flex justify-center text-zinc-600 text-sm sm:text-base'>Documents</div>
        <h1 className='absolute top-1/2 left-1/2 text-[20vw] sm:text-[13vw] -translate-x-1/2 -translate-y-1/2 leading-none tracking-tight font-semibold text-zinc-200'>
            Docs.
        </h1>
    </div>
  )
}

export default Background