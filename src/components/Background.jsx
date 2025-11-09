import React from 'react'

const Background = () => {
    return (
        <>
        <div className='fixed z-2 w-full h-screen'>
            <div className='absolute mt-8 w-full py-10 flex justify-center text-zinc-500 font-semibold text-xl'>Documents.</div>
            <h1 className='absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] font-semibold text-[14vw] leading-none tracking-tight text-zinc-950'>Docs.</h1>
        </div>
        </>
    )
}

export default Background
