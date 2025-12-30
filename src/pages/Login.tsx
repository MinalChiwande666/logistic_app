import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom';
import { Auth } from '../context/AuthContext';
const Login = () => {
  const [email, setEmail] = useState<String | any>('');
  const [password, setPassword] = useState<String | any>('');
  const {login} = Auth()!;
  const navigate = useNavigate();
  const handleLogin = (e : React.FormEvent) =>{
    e.preventDefault();
    console.log('Email : ', email);
    console.log('Password : ', password)
    login('dummy_token_12345');
    navigate('/dashboard')
  }
  return (
    <div
    className='min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-red-700 px-4'
    >
      <div className='w-full max-w-md bg-white rounded-xl shadow-lg p-8'>
        <h2 className="text-2xl font-bold text-center text-gray-800">
          Logistics Management System
        </h2>

        <p className="text-center text-gray-500 text-sm mt-1">
          Sign to your account
        </p>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Email Address</label>

            <input 
            type="email" 
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
            placeholder='admin@company.com'
            value={email} 
            onChange={(e)=>setEmail(e.target.value)}
            />
          </div>

           <div>
            <label className="block text-sm text-gray-600 mb-1">Password</label>

            <input 
            type="password" 
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" 
            placeholder='*********'
            value={password} 
            onChange={(e)=>setPassword(e.target.value)}
            />
          </div>

          <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition">Login</button>
        </form>

         <p className="text-center text-xs text-gray-400 mt-6">
          © 2025 Logistics Management System
        </p>
      </div>
    </div>
  )
}

export default Login