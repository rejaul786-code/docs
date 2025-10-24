import React, { useRef } from 'react'
import Card from './card';

function Foreground() {

    const ref = useRef(null);

    const data = [
        {
            desc: "Hii folks, How are you? how is this project?? Awesome???",
            filesize: "0.9mb",
            close: true,
            tag :{ isOpen: true , tagTitle: "Download Now", tagColor:"green" },
        },
        {
            desc: "Hii folks, How are you? how is this project?? Awesome???",
            filesize: "0.9mb",
            close: true,
            tag :{ isOpen: true , tagTitle: "Download Now", tagColor:"blue" },
        },
        {
            desc: "Hii folks, How are you? how is this project?? Awesome???",
            filesize: "0.9mb",
            close: false,
            tag :{ isOpen: true , tagTitle: "Download Now", tagColor:"green" },
        },
        {
            desc: "Hii folks, How are you? how is this project?? Awesome???",
            filesize: "0.9mb",
            close: true,
            tag :{ isOpen: true , tagTitle: "Download Now", tagColor:"blue" },
        },
    ];

    return (
        <div ref={ref} className='fixed z-3 w-full h-full top-0 left-0 flex flex-wrap gap-5 sm:gap-10 p-2 sm:p-5 bg-sky-800/50'>
            {data.map((item, index) => (
                <Card key={index} data={item} reference={ref}/>
            ))}
        </div>
    )
}

export default Foreground