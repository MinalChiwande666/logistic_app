import {createContext, useState, useContext, useEffect} from 'react';

export interface Order {
    id: string;
    customername: string;
    status: string;
    pickupAddress: string;
    deliveryAddress: string;
    weight: string;
    amount: string;
}

interface OrderContextType {
    orders : Order[];
    addOrder: (order: Order)=>void;
    deleteOrder: (id: string)=> void;
    updateStatus: (is:string, status:string)=> void;
}

const OrderContext = createContext<OrderContextType | null>(null);

export const OrderProvider = ({children}:{children : React.ReactNode})=>{
    const [orders,setOrders] = useState<Order[]>([]);

    useEffect(()=>{
      const storedOrders = localStorage.getItem('orders');
      if(storedOrders) setOrders(JSON.parse(storedOrders));
    },[])

    // useEffect(()=>{
    //   localStorage.setItem('orders', JSON.stringify(orders))
    // },[orders])

    const addOrder = (order:Order)=>{
        localStorage.setItem('orders', JSON.stringify(orders.concat(order)))
        setOrders([
            ...orders,
            order
        ])
    }

    const deleteOrder = (id:string)=>{
        const filteredOrders = orders.filter((order)=> order.id !== id);
        setOrders(filteredOrders);
    };

    const updateStatus = (id:string, status:string)=>{
        setOrders(orders.map((o)=> o.id === id? {...o, status}:o))

        const update = orders.map((o)=> o.id === id? {...o, status}:o);
        localStorage.setItem('orders', JSON.stringify(update))
    }
    return(
        <OrderContext.Provider value={{orders, addOrder, deleteOrder, updateStatus}}>
            {children}
        </OrderContext.Provider>
    )
}

export const useOrder = ()=> useContext(OrderContext)!;