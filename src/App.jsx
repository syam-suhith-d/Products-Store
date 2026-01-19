import { useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import { addToCart, decreaseQuantity, increaseQuantity, removeFromCart } from './cartSlice';
import { fetchProducts } from './productSlice';

function App(){
    var {products,loading,error} = useSelector((state)=>state.products)
    var cartItems = useSelector((state) => state.cart.cartItems);
    console.log(error);
    console.log(cartItems)
    var dispatch = useDispatch()
    useEffect(()=>{
        dispatch(fetchProducts())
    },[dispatch])
    
    return(
        <div>
            <h1 style={{textAlign:'center'}}>Products</h1>
            {
                loading ? <h1 style={{textAlign:'center'}}>Loading ...</h1> : (
                    <div>
                        {
                            products.map((item) => (
                                <div key={item.id}>
                                    <h1>{item.title}</h1>
                                    <button onClick={() => dispatch(addToCart(item))}>
                                    Add to Cart
                                    </button>
                                </div>
                            ))
                        }
                    </div>
                )
            }
            <div>
                {
                    cartItems.length > 0 ? (
                        <div>
                            <h1 style={{textAlign:'center'}}>Cart Items</h1>

                            {cartItems.map((item) => (
                                <div key={item.id}>
                                    <h2>{item.title}</h2>

                                    <div className="quantity-controls">
                                        <button
                                            onClick={() => dispatch(decreaseQuantity(item.id))}
                                            disabled={item.quantity === 1}
                                        >
                                        -
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button onClick={() => dispatch(increaseQuantity(item.id))}>
                                        +
                                        </button>
                                    </div>

                                    <button onClick={() => dispatch(removeFromCart(item.id))}>
                                        Remove from Cart
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        null
                        )   
                }
                </div>
        </div>
    )
}

export default App