import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='shadow-md flex bg-black justify-between py-4 px-6 items-center'>
        <span className='!text-black# text-3xl font-bold'>LOGO</span>
        <div className='flex gap-10 text-xl'>
            <Link className='!text-black# hover:underline transition' to='/'>Home</Link>
            <Link className='!text-black# hover:underline transition' to='/tasks'>Tasks</Link>
        </div>
    </div>
  )
}

export default Navbar