import { useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import { loginUser } from "../features/auth/authSlice";

import { useNavigate } from "react-router-dom";


function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const dispatch = useDispatch();

const navigate = useNavigate();
    const { loading, error } = useSelector(
        (state) => state.auth
    );
    const handleLogin = async (e) => {

        e.preventDefault();

        try {

         await dispatch(
                loginUser({ email, password })
     ).unwrap();

            navigate("/");

        } catch (error) {
      console.log(error);

        }

    };


    return (

        <form onSubmit={handleLogin}>

           <h2>Login</h2>

            <input
                type="email"
            value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
             required
            />

            <input
                type="password"
               value={password}
              onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
              required
            />

            <button disabled={loading}>
                {loading ? "Logging in..." : "Login"}
         </button>

         {error && <p>Login failed. Check your credentials.</p>}

        </form>

    );

}

export default LoginPage;