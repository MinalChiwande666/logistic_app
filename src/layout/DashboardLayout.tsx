import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

const DashboardLayout = ({children} : {children : React.ReactNode}) => {
    const [sidebarOpen,setSidebarOpen] = useState<Boolean | any>(false)
  return (
    <div className='flex'>
        <Sidebar
        isOpen={sidebarOpen}
        onClose={()=>setSidebarOpen(false)}
        />

        <div className="flex-1 bg-gray-100 min-h-screen">
            <Header onMenuClick={()=>setSidebarOpen(true)}/>
            <main className="p-6">{children}</main>        
        </div>
    </div>
  )
}

export default DashboardLayout