import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { fetchProducts } from "../features/products/productSlice";

import { addToCart } from "../features/cart/cartSlice";

import { logout } from "../features/auth/authSlice";


function ProductListPage() {

    const dispatch = useDispatch();

    const { items, loading, error } = useSelector(
        (state) => state.products
    );
    const { user } = useSelector((state) => state.auth);
    const { items: cartItems } = useSelector((state) => state.cart);
    const [category, setCategory] = useState("");


    useEffect(() => {

        dispatch(fetchProducts(
          category ? { category } : {}
        ));

    }, [dispatch, category]);

    const filteredItems = category
        ? items.filter(
            (product) =>
                product.category?.toLowerCase() === category.toLowerCase()
        )
        : items;


    return (

        <div>

            <nav>
                <Link to="/sell">Sell Product</Link>
                {" | "}
                <Link to="/cart">Cart ({cartItems.length})</Link>
               {!user && (
                    <>
                        {" | "}
                        <Link to="/login">Login</Link>
                    </>
                )}
                {user && (
                    <>
                        {" | "}
                        <button onClick={() => dispatch(logout())}>
                       Logout
                        </button>
                    </>
                )}
            </nav>

            <h2>Available Products</h2>

            <select
              value={category}
                onChange={(e) => setCategory(e.target.value)}
         >
             <option value="">All Categories</option>
             <option value="Electronics">Electronics</option>
                <option value="Books">Books</option>
                <option value="Furniture">Furniture</option>
            </select>

            {loading && <p>Loading products...</p>}

            {error && <p>Unable to load products.</p>}

            <div>

                {filteredItems.map((product) => (

                    <div key={product.id}>
                        <img
                     src={product.image_url}
                            alt={product.title}
                            width="150"                   />
                        <h3>{product.title}</h3>
                  <p>{product.description}</p>

                      <p>₹{product.price}</p>
              <button onClick={() =>
                            dispatch(addToCart(product))
                        }>
                            Add to Cart
                    </button>
                    {user && product.seller === user.id && (
                        <>
                            {" "}
                            <Link to={`/sell/${product.id}`}>Edit Product</Link>
                        </>
                    )}
                  </div>

                ))}

            </div>

        </div>

    );

}

export default ProductListPage;