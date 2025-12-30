import React from 'react'
import { Auth } from '../context/AuthContext'

interface Props{
  onMenuClick : ()=> void;
}

const Header = ({onMenuClick}:Props) => {
    const {logout} = Auth()!;
  return (
    <div className='flex justify-between items-center bg-white p-4 shadow'>
      <div className="flex items-center gap-3">
        {/* hamburger */}
        <button 
        onClick={onMenuClick}
        className="md:hidden text-2xl">
           ☰
        </button>
      </div>
        <h1 className="font-semibold text-lg">Dashboard</h1>
        <button 
        onClick={logout}
        className="bg-red-500 text-white px-3 py-1 rounded">Logout</button>
    </div>
  )
}

export default Header