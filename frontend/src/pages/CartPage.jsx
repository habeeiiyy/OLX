import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import {
    updateQuantity,
    removeFromCart
} from "../features/cart/cartSlice";


function CartPage() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { items } = useSelector(
        (state) => state.cart
    );


    return (

        <div>

            <nav>
                <Link to="/">Back to Products</Link>
            </nav>

            <h2>My Cart</h2>

            {items.map((item) => (

                <div key={item.product.id}>

                    <h3>{item.product.title}</h3>

                    <p>₹{item.product.price}</p>

                    <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                            dispatch(updateQuantity({
                                id: item.product.id,
                                quantity: Number(e.target.value)
                            }))
                        }
                    />

                    <button onClick={() =>
                        dispatch(removeFromCart(item.product.id))
                    }>
                        Remove
                    </button>

                </div>

            ))}

            <p>
                Total: ₹
                {items.reduce(
                    (total, item) =>
                        total +
                        Number(item.product.price) * item.quantity,
                    0
                )}
            </p>

            <button
                disabled={items.length === 0}
                onClick={() => navigate("/checkout")}
            >
                Proceed to Checkout
            </button>

        </div>

    );

}

export default CartPage;