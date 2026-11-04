import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";


const Order = () => {
  const { currency, backendUrl, token} = useContext(ShopContext);

  const [orderData, setOrderData] = useState([]);

  const loadOrderData = async () => {
     
    try {
      if(!token){
        return null;
      }

      const response = await axios.post(backendUrl + "/api/order/userorders", {}, {headers:{token}});
      if (response.data.success) {
       let allordersItem = [];
       response.data.orders.map((order) => {
        order.items.map((item) => {
          item['status'] = order.status;
          item['payment'] = order.payment;
          item['paymentMethod'] = order.paymentMethod;
          item['date'] = order.date;
          allordersItem.push(item);
        });
      });  
        setOrderData(allordersItem.reverse());

      } else {
        console.log(response.data.message) 
      }

    } catch (error) {
      console.log(error.message);
    }


  }
  
  useEffect(()=>{
    loadOrderData();
  },[token])
  return (
    <>
      <div className="border-t border-gray-200 pt-16 ">
        <div className="text-2xl flex justify-start mb-4">
          <Title text1={"MY"} text2={"ORDERS"} />
        </div>
        <div className="">
          {orderData.map((item, index) => (
            <div
              key={index}
              className="py-4 border-t border-b border-gray-200 text-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
            >
              <div className="flex items-start gap-6 text-sm">
                <img className="w-16 sm:w-20" src={item.image[0]} alt="" />
                <div className="">
                  <p className="sm:text-base font-medium">{item.name}</p>
                  <div className="flex items-center gap-3 mt-2 text-base text-gray ">
                    <p>{currency}{item.price}</p>
                    <p>Quantity: {item.quantity} </p>
                    <p>Size:{item.size}</p>
                  </div>
                  <p>
                    Date: <span className="text-gray-400">{new Date(item.date).toDateString()}</span>
                  </p>
                  <p className="text-[15px]">Payment Method: {item.paymentMethod}</p>
                </div>
              </div>
              <div className="md:w-1/2 flex justify-between">
                <div className="flex items-center gap-2">
                  <p className="min-w-2 h-2 rounded-full bg-green-500"></p>
                  <p className="text-sm md:text-base">{item.status}</p>
                </div>
                <button onClick={loadOrderData} className="border border-gray-200 rounded py-2 px-3">
                  Track Order
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Order;
