import React from 'react'
import { IoDocumentTextSharp } from "react-icons/io5";
import { IoIosCloudDownload } from "react-icons/io";
import { IoMdCloseCircle } from "react-icons/io";
import { motion } from "framer-motion"

function Card({data, reference }) {
  return (
    <motion.div 
        drag 
        dragConstraints={reference} 
        whileDrag={{scale: 1.1}} 
        dragElastic={0.2} 
        className='relative w-44 sm:w-60 h-60 sm:h-72 rounded-[2.5rem] sm:rounded-[45px] bg-zinc-900/90 text-white px-4 sm:px-8 py-5 sm:py-10 overflow-hidden'
    >
        <IoDocumentTextSharp size={24} />
        <p className='text-sm sm:text-base mt-3 sm:mt-5 font-semibold leading-tight'>{data.desc}</p>
        <div className='footer absolute bottom-0 w-full left-0'>
            <div className='flex items-center justify-between w-full px-4 sm:px-8 py-2 sm:py-3 mb-3'>
                <h5 className='text-xs sm:text-sm'>{data.filesize}</h5>
                <span className='w-7 h-7 bg-zinc-600 rounded-full flex items-center justify-center'>
                    {data.close ? <IoMdCloseCircle/> : <IoIosCloudDownload size=".7em" color='#fff'/> }
                </span>
            </div>
            {data.tag.isOpen && (
                <div className={`tag w-full py-2 sm:py-4 ${data.tag.tagColor==="blue"? "bg-blue-600" : "bg-green-600"} flex items-center justify-center`}>
                    <h3 className='text-xs sm:text-sm font-semibold'>{data.tag.tagTitle}</h3>
                </div>
            )}
        </div>
    </motion.div>
  )
}

export default Card