import { useDispatch, useSelector } from "react-redux";

import { checkoutProducts } from "../features/checkout/checkoutSlice";

import { clearCart } from "../features/cart/cartSlice";

import { fetchProducts } from "../features/products/productSlice";


function CheckoutPage() {

    const dispatch = useDispatch();
    const { items } = useSelector(
        (state) => state.cart
    );

    const { loading, success, error } = useSelector(
        (state) => state.checkout
    );

    const handleCheckout = async () => {

        const productIds = items.map(
            (item) => item.product.id
        );

        try {

            await dispatch(
             checkoutProducts(productIds)
            ).unwrap();

            dispatch(clearCart());
            dispatch(fetchProducts());
        } catch (error) {

            console.log(error);

        }

    };


    return (

        <div>

            <h2>Checkout</h2>
            <button
                onClick={handleCheckout}
               disabled={loading || items.length === 0}
           >

                {loading ? "Processing..." : "Confirm Checkout"}
            </button>

            {success && <p>Checkout successful!</p>}

            {error && <p>Checkout failed. Try again.</p>}

        </div>

    );

}

export default CheckoutPage;