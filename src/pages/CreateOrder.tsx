import React from 'react'
import DashboardLayout from '../layout/DashboardLayout'
import { useNavigate } from 'react-router-dom'

const CreateOrder = () => {
  const navigate = useNavigate();
  return (
    <DashboardLayout>
      <h2 className="font-bold text-xl mb-6">Create Order</h2>
      <form className="bg-white p-6 rounded shadow max-w-3xl">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">Customer Name</label>
            <input
              name='customername'
              type="text" required className="w-full border rounded px-3 py-2" />
          </div>

          <div>
            <label className="block text-sm mb-1">Order Status</label>
            <select name="status" id="" className='w-full border rounded px-3 py-2'>
              <option>Pending</option>
              <option>In Transit</option>
              <option>Delivered</option>
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1">Pickup Address</label>
            <input
              name="pickupAddress"

              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Delivery Address</label>
            <input
              name="deliveryAddress"
              type="text" required
              className="w-full border rounded px-3 py-2" />
          </div>

          <div>
            <label className="block text-sm mb-1">Weight (KG)</label>
            <input
              name='weight'
              type="number" required className="w-full border rounded px-3 py-2" />
          </div>

          <div>
            <label className="block text-sm mb-1">Amount (₹)</label>
            <input
              type="number"
              name='amount'
              required className="w-full border rounded px-3 py-2" />
          </div>

          <div className='flex gap-3 mt-6'>
            <button
              type='submit'
              className="bg-blue-600 text-white px-6 py-2 rounded">
              Save Order
            </button>
          </div>

          <div className='flex gap-3 mt-6'>
            <button
              type='button'
              onClick={() => navigate('/orders')}
              className="border px-6 py-2 rounded">
              cancel
            </button>
          </div>

        </div>
      </form>
    </DashboardLayout>
  )
}

export default CreateOrder