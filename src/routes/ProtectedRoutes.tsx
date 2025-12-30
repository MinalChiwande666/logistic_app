import React, { JSX } from 'react'
import { Auth } from '../context/AuthContext'
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({children} : {children : JSX.Element}) => {
    // const {isAuthenticated} = Auth();
    const isAuthenticated = Auth()?.isAuthenticated;
  return isAuthenticated ? children : <Navigate to={"/"}/>
}

export default ProtectedRoute