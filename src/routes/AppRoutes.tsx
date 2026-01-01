import React from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Login from '../pages/Login'
import ProtectedRoute from './ProtectedRoutes'
import Dashboard from '../pages/Dashboard'
import Orders from '../pages/Orders'
import CreateOrder from '../pages/CreateOrder'
const AppRoutes = () => {
  return (
    <BrowserRouter>
     <Routes>
      <Route path='/' element={
       
        <Login/>
       
        }/>

      <Route path='/dashboard'
      element={
        <ProtectedRoute>
          <Dashboard/>
        </ProtectedRoute>
      }
      />
       <Route path='/orders'
      element={
        <ProtectedRoute>
          <Orders/>
        </ProtectedRoute>
      }
      />

          <Route path='/orders/create-order'
      element={
        <ProtectedRoute>
          <CreateOrder/>
        </ProtectedRoute>
      }
      />
     </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes