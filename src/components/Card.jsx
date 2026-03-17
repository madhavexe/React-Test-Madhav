import React from 'react'

const Card = ({title, idx, deleteNote}) => {
  return (
    <div className='p-4 h-60 w-45 bg-white rounded-2xl flex flex-col justify-between'>
        <p className='text-2xl !text-black'>{title}</p>
        <button onClick={()=>{
            deleteNote(idx)
        }} className='bg-red-500 rounded py-2 w-full active:scale-95 transition'>Delete Note</button>
    </div>
  )
}

export default Card