import React from 'react'
import { Auth } from '../context/AuthContext'
import DashboardLayout from '../layout/DashboardLayout';
import StatCard from '../components/StatCard';
import { useOrder } from '../context/OrderContext';

const Dashboard = () => {
    const {logout} = Auth()!;
    const {orders} = useOrder()!;

    const totalorder = orders.length || 0;

    const totalDelivered = orders.filter((o)=> o.status === 'Delivered').length || 0;
  return (
    <DashboardLayout>
       <div>
        <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <StatCard title='Total Orders' value={totalorder}/>
          <StatCard title='Delivered Orders' value={totalDelivered}/>
          <StatCard title='Delivered Orders' value={totalDelivered}/>
          <StatCard title='Delivered Orders' value={totalDelivered}/>
        </div>
       </div>
    </DashboardLayout>
  )
}

export default Dashboard