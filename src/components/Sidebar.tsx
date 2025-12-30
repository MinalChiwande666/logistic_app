import React from 'react'
import { Link } from 'react-router-dom'
interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {


  return (
    <>
      {
        isOpen && (
          <div
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden" />
        )
      }
      <div
        // className='w-64 bg-gray-900 text-white min-h-screen p-5 hidden md:block'
        className={`
      fixed md:static z-50 top-0 left-0 h-full min-h-screen w-64 bg-gray-900 text-white p-5
      transform transition-transform duration-300 
      ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      md:translate-x-0
      `}

      >
        <h2 className="text-xl font-bold mb-8">Logistics</h2>

        <nav className='space-y-6'>
          <div>
            <Link to={"/dashboard"} onClick={onClose} className='block hover:text-blue-400'>
              Dashboard
            </Link>
          </div>
          <div>
            <Link to="/orders" onClick={onClose} className='block hover:text-blue-400'>
              Orders
            </Link>
          </div>
        </nav>
      </div>
    </>
  )
}

export default Sidebar