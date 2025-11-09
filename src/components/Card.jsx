import React from 'react'
import { FaRegFileAlt } from "react-icons/fa";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { MdDownloadForOffline } from "react-icons/md";
import { motion } from "motion/react";

const Card = ({data, reference}) => {
  return (
    <motion.div drag dragConstraints={reference} whileDrag={{scale: 1.1}}
    dragElastic={0.1} dragTransition={{bounceStiffness: 200, bounceDamping:400}}
    className='relative flex-shrink:0 w-50 h-60 rounded-[45px] bg-zinc-700 text-white px-8 py-10 overflow-hidden'>
      <FaRegFileAlt />
      <p className='text-sm leading-tight mt-5 font-semibold '>{data.desc}</p>
      <div className="footer absolute bottom-0  w-full  left-0">
        <div className=' flex justify-between py-3 px-6 items-center mb-1'>
          <h5 >{data.filesize}</h5>
          <span >
            {data.close ? <IoIosCloseCircleOutline size="1.5em"/> : <MdDownloadForOffline size="1.5em" />}
            
          </span>
        </div>
        {data.tag.isOpen && (
          <div className={`tag w-full py-4 ${data.tag.tagColor === "blue" ? "bg-blue-500" : "bg-green-600"} flex justify-center items-center `}>
          <h3 className='text-sm font-semibold'>{data.tag.tagTitle}</h3>
        </div>
      ) }
      </div>
    </motion.div>
  )
}

export default Card
