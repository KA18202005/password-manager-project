import React from 'react'

const Footer = () => {
    return (
        <div className='flex flex-col justify-center items-center bg-slate-800 text-white w-full'>
            <div>
                <div className="logo font-bold text-white text-2xl">
                    <span className="text-green-500"> &lt;</span>
                    <span>Pass</span>
                    <span className="text-green-500">OP/&gt;</span>

                </div>
            </div>
            <div className='flex justify-center items-center'>Created with <img className='w-7 mx-2' src="/icons/heart.png" alt="heart" /> by Kavya Agarwal</div>
        </div>
    )
}

export default Footer
