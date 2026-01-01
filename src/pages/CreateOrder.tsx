import React from 'react'
import DashboardLayout from '../layout/DashboardLayout'
import { useNavigate } from 'react-router-dom'
import { useOrder } from '../context/OrderContext';
import {v4 as uuidv4} from 'uuid';
const CreateOrder = () => {
  const navigate = useNavigate();
  const {addOrder} = useOrder()!;
  const [form, setForm] = React.useState({
    customername: '',
    status: 'Pending',
    pickupAddress: '',
    deliveryAddress: '',
    weight: '',
    amount: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    addOrder({
      id: uuidv4(),
      ...form
    })
    
    setForm({
      customername: '',
      status: 'Pending',
      pickupAddress: '',
      deliveryAddress: '',
      weight: '',
      amount: ''
    })

    navigate('/orders');
  }
  return (
    <DashboardLayout>
      <h2 className="font-bold text-xl mb-6">Create Order</h2>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow max-w-3xl">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">Customer Name</label>
            <input
              name='customername'
              type="text"
              onChange={handleChange}
              value={form.customername}
              required
              className="w-full border rounded px-3 py-2" />
          </div>

          <div>
            <label className="block text-sm mb-1">Order Status</label>
            <select name="status" id=""
              onChange={handleChange}
              value={form.status} className='w-full border rounded px-3 py-2'>
              <option>Pending</option>
              <option>In Transit</option>
              <option>Delivered</option>
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1">Pickup Address</label>
            <input
              name="pickupAddress"
              onChange={handleChange}
              type='text'
              value={form.pickupAddress}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Delivery Address</label>
            <input
              name="deliveryAddress"
              type="text"
              onChange={handleChange}
              value={form.deliveryAddress}
              required
              className="w-full border rounded px-3 py-2" />
          </div>

          <div>
            <label className="block text-sm mb-1">Weight (KG)</label>
            <input
              name='weight'
              onChange={handleChange}
              value={form.weight}
              type="number" required className="w-full border rounded px-3 py-2" />
          </div>

          <div>
            <label className="block text-sm mb-1">Amount (₹)</label>
            <input
              type="number"
              onChange={handleChange}
              name='amount'
              value={form.amount}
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