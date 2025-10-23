import React, {useEffect, useState} from "react";
import axios from "axios";

function CartPage() {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchCart = async () => {
            try {
                const token=localStorage.getItem("token");
                const response = await axios.get("http://localhost:5092/api/cart", {
                    headers: {  
                        Authorization: `Bearer ${token}`,
                    },
                });
                setCartItems(response.data || []);
            }
            catch (error) {
                console.error("Error fetching cart items:", error);
                setMessage("Failed to load cart items.");
            }
            finally{
                setLoading(false);
            }
        };
        fetchCart();
    }, []);

    const removeFromCart = async (itemId) => {
        try {
            const token=localStorage.getItem("token");
            await axios.delete(`http://localhost:5092/api/cart/${itemId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                },
            });
            setCartItems(cartItems.filter(item => item.id !== itemId));
            setMessage("Item removed from cart.");
        } 
        catch (error) {
            console.error("Error removing item from cart:", error);
            setMessage("Failed to remove item from cart.");
        }
    };

    const handleCheckout = async () => {
        try {
            const token=localStorage.getItem("token");
            const response = await axios.post("http://localhost:5092/api/order/checkout", {}, {
                headers: {
                    Authorization: `Bearer ${token}`
                },
            });
            setMessage(response.data.message||"Order placed successfully!");
            setCartItems([]);
        }
        catch (error) {
            console.error("Error during checkout:", error);
            setMessage("Checkout failed. Please try again.");
        }
    };
    if (loading) {
        return <div>Loading cart items...</div>;
    }
    return (
        <div style={{ padding: "20px" }}>
            <h2>Your Cart</h2>
            {message && <p style={{color:"green"}}>{message}</p>}
            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (   
                <>
                    <table 
                        style={{ 
                            width: "100%", 
                            borderCollapse: "collapse",
                            margintop:"20px",
                        }}
                        >
                        <thead>
                            <tr>
                                <th style={{ borderBottom: "1px solid #ddd", padding: "10px" }}>Title</th>  
                                <th style={{ borderBottom: "1px solid #ddd", padding: "10px" }}>Author</th>
                                <th style={{ borderBottom: "1px solid #ddd", padding: "10px" }}>Price</th>
                                <th style={{ borderBottom: "1px solid #ddd", padding: "10px" }}>Actions</th>
                                <th style={{ borderBottom: "1px solid #ddd", padding: "10px" }}>Quantity</th>

                            </tr>
                        </thead>
                        <tbody>
                            {cartItems.map((item) => (
                                <tr key={item.id}>
                                    <td style={{ borderBottom: "1px solid #ddd", padding: "10px" }}>{item.book.title}</td>
                                    <td style={{ borderBottom: "1px solid #ddd", padding: "10px" }}>{item.book.author}</td>
                                    <td style={{ borderBottom: "1px solid #ddd", padding: "10px" }}>${item.book.price.toFixed(2)}</td>  
                                    <td style={{ borderBottom: "1px solid #ddd", padding: "10px" }}>{item.quantity}</td>
                                    <td style={{ borderBottom: "1px solid #ddd", padding: "10px" }}>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            style={{
                                                backgroundColor: "#ff4d4d",
                                                color: "white",
                                                border: "none",
                                                padding: "8px 12px",
                                                cursor: "pointer",
                                            }}
                                        >
                                            Remove
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <button
                        onClick={handleCheckout}
                        style={{
                            marginTop: "20px",
                            backgroundColor: "#4CAF50",
                            color: "white",
                            border: "none",
                            padding: "10px 20px",
                            cursor: "pointer",
                            fontSize: "16px",
                        }}
                    >
                        Checkout
                    </button>
                </>
            )}
        </div>
    );
}
const thStyle={
    borderBottom: "1px solid #ddd",
    padding: "10px",
};
const tdStyle={
    borderBottom: "1px solid #ddd",
    padding: "10px",
};
export default CartPage;