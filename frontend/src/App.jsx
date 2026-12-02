import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import ProductListPage from "./pages/ProductListPage";
import SellPage from "./pages/SellPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";

import ProtectedRoute from "./components/ProtectedRoute";
import ErrorBoundary from "./components/ErrorBoundary";


function App() {

    return (

        <BrowserRouter>

          <ErrorBoundary>

                <Routes>

                <Route
                      path="/login"
                       element={<LoginPage />}
                 />
                <Route
                path="/"
                    element={<ProductListPage />}
                  />
                   <Route
                       path="/sell"
                      element={
                            <ProtectedRoute>
                                <SellPage />
                      </ProtectedRoute>
                 }
                    />
                   <Route
                       path="/sell/:id"
            element={
                           <ProtectedRoute>
                    <SellPage />
                        </ProtectedRoute>
                }
                    />

                    <Route
                        path="/cart"
                 element={
                         <ProtectedRoute>
                                <CartPage />
                            </ProtectedRoute>
                       }
                  />
                    <Route
                      path="/checkout"
                      element={
                            <ProtectedRoute>
                     <CheckoutPage />
                            </ProtectedRoute>
                        }
                    />
              </Routes>

            </ErrorBoundary>

        </BrowserRouter>

    );

}

export default App;