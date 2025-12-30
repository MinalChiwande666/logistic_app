import {createContext, useContext, useState} from 'react';

interface AuthContextType {
    isAuthenticated: boolean;
    login : (token:any)=> void;
    logout : ()=> void
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({children}: {children : React.ReactNode}) =>{
    const [isAuthenticated, setisAuthenticated] = useState<Boolean | any>(
        !!localStorage.getItem("token")
    )

    const login = (token:any)=>{
        localStorage.setItem("token", JSON.stringify(token));
        setisAuthenticated(true)
    }

    const logout = () =>{
        localStorage.removeItem("token")
        setisAuthenticated(false)
    }

    return (
        <AuthContext.Provider value={{isAuthenticated, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}

export const Auth = ()=> useContext(AuthContext)