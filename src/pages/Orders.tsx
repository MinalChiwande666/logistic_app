import React from 'react'
import DashboardLayout from '../layout/DashboardLayout'
import { useOrder } from '../context/OrderContext'
import { useNavigate } from 'react-router-dom';

const Orders = () => {

    const { orders, deleteOrder , updateStatus} = useOrder()!;
    const navigate = useNavigate();
    return (
        <DashboardLayout>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Orders</h2>
                <button
                    onClick={() => {
                        navigate('/orders/create-order')
                    }}
                    className="bg-blue-500 px-5 py-2 rounded text-white">
                    + Create Order
                </button>
            </div>
            <div className="bg-white shadow rounded overflow-x-auto">
                <table className="min-w-full text-sm">
                    <thead className="bg-gray-200">
                        <tr>
                            <th className="p-3 text-left">Order ID</th>
                            <th className="p-3 text-left">Customer</th>
                            <th className="p-3 text-left">Status</th>
                            <th className="p-3 text-left">Amount</th>
                            <th className="p-3 text-left">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {
                            orders.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className='p-3 text-gray-500'>No Orders Found!!!</td>
                                </tr>
                            ) :
                                orders.map((order) => (
                                    <tr key={order?.id} className="border-t">
                                        <td className="p-3">{order.id}</td>
                                        <td className="p-3">{order.customername}</td>
                                        <td className={`p-3 ${order?.status === 'Delivered' ? 'text-green-600' : order?.status === 'In Transit' ? 'text-yellow-600' : 'text-red-600'}`}>
                                            <select value={order.status}
                                            className='border p-1'
                                            onChange={(e)=> updateStatus(order?.id, e.target.value)}>
                                                <option>Pending</option>
                                                <option>In Transit</option>
                                                <option>Delivered</option>
                                            </select>
                                        </td>
                                        <td className="p-3">₹{order.amount}</td>
                                        <td className="p-3">
                                            <button
                                                onClick={() => deleteOrder(order.id)}
                                                className='bg-red-500 text-white font-semibold px-4 py-2 rounded'>
                                                Delete
                                            </button>
                                        </td>
                                    </tr>

                                ))
                        }

                    </tbody>
                </table>
            </div>
        </DashboardLayout>
    )
}

export default Orders