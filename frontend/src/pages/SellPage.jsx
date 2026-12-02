import { useEffect } from "react";

import { useForm } from "react-hook-form";

import { useDispatch, useSelector } from "react-redux";

import { useNavigate, useParams } from "react-router-dom";

import {
    createProduct,
    updateProduct,
    fetchProductDetails
} from "../features/products/productSlice";


function SellPage() {

    const dispatch = useDispatch();

    const navigate = useNavigate();

    const { id } = useParams();

    const { selectedProduct, loading, error } = useSelector(
        (state) => state.products
    );


    const {
        register,
        handleSubmit,
        reset,
        setError,
        formState: { errors, isSubmitting }
    } = useForm({

        defaultValues: {
            title: "",
            description: "",
            price: "",
            category: "",
            image_url: ""
        }

    });


    useEffect(() => {

        if (id) {
            dispatch(fetchProductDetails(id));
        }

    }, [id, dispatch]);


    useEffect(() => {

        if (id && selectedProduct?.id === Number(id)) {

            reset({
                title: selectedProduct.title,
                description: selectedProduct.description,
                price: selectedProduct.price,
                category: selectedProduct.category,
                image_url: selectedProduct.image_url
            });

        }

    }, [id, selectedProduct, reset]);


    const onSubmit = async (data) => {

        try {

            if (id) {

                await dispatch(
                    updateProduct({
                        id,
                        data
                    })
                ).unwrap();

            } else {

                await dispatch(
                    createProduct(data)
                ).unwrap();

            }

            navigate("/");

        } catch (err) {

            const backendErrors = err?.errors || {};

            if (backendErrors.title) {
                setError("title", { message: backendErrors.title[0] });
            }
            if (backendErrors.description) {
                setError("description", { message: backendErrors.description[0] });
            }
            if (backendErrors.price) {
                setError("price", { message: backendErrors.price[0] });
            }
            if (backendErrors.category) {
                setError("category", { message: backendErrors.category[0] });
            }
            if (backendErrors.image_url) {
                setError("image_url", { message: backendErrors.image_url[0] });
            }

            if (
                !backendErrors.title &&
                !backendErrors.description &&
                !backendErrors.price &&
                !backendErrors.category &&
                !backendErrors.image_url
            ) {
                setError("root", {
                    message: "Failed to save product. Please try again."
                });
            }

        }

    };


    return (

        <form onSubmit={handleSubmit(onSubmit)}>

            <h2>{id ? "Update Product" : "Sell Product"}</h2>

            {id && loading && <p>Loading product...</p>}

            {id && error && <p>Unable to load product.</p>}


            <label>Product Title</label>

            <input
                {...register("title", {
                    required: "Title is required"
                })}
            />

            <p>{errors.title?.message}</p>


            <label>Description</label>

            <textarea
                {...register("description", {
                    required: "Description is required",
                    minLength: {
                        value: 20,
                        message: "Minimum 20 characters required"
                    }
                })}
            />

            <p>{errors.description?.message}</p>


            <label>Price</label>

            <input
                type="number"
                step="0.01"
                {...register("price", {
                    required: "Price is required",
                    valueAsNumber: true,
                    min: {
                        value: 0.01,
                        message: "Price must be positive"
                    }
                })}
            />

            <p>{errors.price?.message}</p>


            <label>Category</label>

            <select
                {...register("category", {
                    required: "Choose a category"
                })}
            >

                <option value="">Select category</option>
                <option value="Electronics">Electronics</option>
                <option value="Books">Books</option>
                <option value="Furniture">Furniture</option>

            </select>

            <p>{errors.category?.message}</p>


            <label>Image URL</label>

            <input
                type="url"
                {...register("image_url")}
            />

            <p>{errors.image_url?.message}</p>

            {errors.root && <p>{errors.root.message}</p>}


            <button disabled={isSubmitting}>

                {isSubmitting
                    ? "Saving..."
                    : id ? "Update Product" : "Publish Product"
                }

            </button>

        </form>

    );

}

export default SellPage;