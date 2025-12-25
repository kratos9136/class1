import React from 'react'

const Card = (props) => {
    
    
    return (
        <div className='h-96 w-72 flex  items-center justify-between flex-col border-black rounded-4xl border-2 p-[9px] py-[5px] shadow-lg shadow-gray-400 relative' >
            <div style={{backgroundImage:`url(${props.backgroundPhoto})`}} className={`h-[35%] w-[103%] bg-cover  rounded-4xl  `} >
            <img className='rounded-[50%] h-[100px] w-[100px] absolute top-[90px] left-[25px]' src={props.photo} alt="" />
            <button className='bg-yellow-500 absolute left-[70%] bottom-[90%] rounded-[10px]'>Follow +</button>
            </div>



            <div className='' >
                <h1 className='text-xl  mr-[90px] font-bold  right-[20%]' >{props.name}</h1>
                <p className=''>{props.bio}</p>
            </div>



            <div className='flex gap-[40px]  ' >
                <div className='mb-[20px]' >
                <h1 className='font-bold'>{props.like}</h1>
                <p>Likes</p>
                </div>

                <div>
                <h1 className='font-bold'>{props.post} </h1>
                <p>Posts</p>
                </div>

                <div>
                <h1 className='font-bold'>{props.views} </h1>
                <p>Views</p>
                </div>
                
               
            </div>
        </div>

    )
}

export default Card