import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-gray-800 flex justify-between items-center h-14'>
      <div className="flex justify-center items-center mx-5">
        <div className=""><img src="/icons/lock.png" alt="lock" width="50px" /></div>
        <div className='text-2xl text-white font-bold'>PassOP</div>
      </div>
      <button className='text-white w-30 bg-blue-900 flex justify-center items-center rounded-full cursor-pointer  hover:bg-blue-800 ring-white ring-1 mx-5'>
        <img className="w-8 p-1" src="icons/github.png" alt="" />
        <span className='px-3 font-bold'>GitHub</span>
      </button>
    </nav>
  )
}

export default Navbar
