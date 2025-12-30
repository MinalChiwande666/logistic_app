import React from 'react'
import DashboardLayout from '../layout/DashboardLayout'

const Orders = () => {
    return (
        <DashboardLayout>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Orders</h2>
                <button className="bg-blue-500 px-5 py-2 rounded text-white">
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
                        </tr>
                    </thead>

                    <tbody>
                        <tr className="border-t">
                            <td className="p-3">ORD001</td>
                            <td className="p-3">Amazon Seller</td>
                            <td className="p-3 text-green-600">Delivered</td>
                            <td className="p-3">₹1200</td>
                        </tr>

                        <tr className="border-t">
                            <td className="p-3">ORD002</td>
                            <td className="p-3">Flipkart Hub</td>
                            <td className="p-3 text-yellow-600">In Transit</td>
                            <td className="p-3">₹800</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </DashboardLayout>
    )
}

export default Orders