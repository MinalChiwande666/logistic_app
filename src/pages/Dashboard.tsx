import React from 'react'
import { Auth } from '../context/AuthContext'
import DashboardLayout from '../layout/DashboardLayout';

const Dashboard = () => {
    const {logout} = Auth()!;
  return (
    <DashboardLayout>
    <div className='min-h-screen bg-gray-100 p-6'>
        <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Logistics Dasboard</h1>

            <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded">Logout</button>
        </div>

        <p className="mt-6 text-gray-600">
            Welcome to Logistics Management System
        </p>
    </div>
    </DashboardLayout>
  )
}

export default Dashboard