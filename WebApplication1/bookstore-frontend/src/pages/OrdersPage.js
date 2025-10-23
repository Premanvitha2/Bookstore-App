import React, { useEffect, useState } from 'react';
import axios from 'axios';

function OrdersPage() {
    const [orders, setOrders] = useState([]);
    const [message, setMessage] = useState("");


useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://localhost:5092/api/order/history", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        console.log("✅ Orders fetched:", response.data);
        setOrders(response.data);
      } catch (error) {
        console.error("Error fetching orders:", error);
        setMessage("Failed to fetch orders.");
      }
    };

    fetchOrders();
  }, []);



  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Orders</h2>
      {message && <p style={{color: "red"}}>{message}</p>}
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => {
          

           const total = order.orderDetails?.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
          ) ?? 0;

           return (
            <div
              key={order.id}
              style={{
                marginBottom: "20px",
                padding: "15px",
                border: "1px solid #ccc",
                borderRadius: "8px",
                backgroundColor: "#f9f9f9",
              }} >
            
              <h3>Order #{order.id}</h3>
              <p>
                <strong>Date:</strong>{" "}
                {new Date(order.orderDate).toLocaleDateString()}
              </p>

              <h4>Items:</h4> 
              {order.orderDetails?.length>0?(
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  marginTop: "10px",
                }}
              >
                <thead>
                  <tr>
                    <th style={thStyle}>Title</th>
                    <th style={thStyle}>Quantity</th>
                    <th style={thStyle}>Price</th>
                  </tr>
                </thead>
                <tbody>
                  {order.orderDetails?.map((detail, index) => (
                    <tr key={index}>
                      <td style={tdStyle}>{detail.book?.title || "N/A"}</td>
                      <td style={tdStyle}>{detail.quantity}</td>
                      <td style={tdStyle}>${detail.price.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              ):(
                <p> No items found ofr this order.</p>
         
              )}
              <p 
              style={{
                marginTop:"10px",
                fontWeight:"bold",
                textAlign:"right",
              }}>
                Total:${total.toFixed(2)}
              </p>
            </div>
           );
        })
      )}
    </div>
  );
}

const thStyle = {
  borderBottom: "1px solid #ddd",
  padding: "8px",
  textAlign: "left",
};

const tdStyle = {
  borderBottom: "1px solid #eee",
  padding: "8px",
};

export default OrdersPage;