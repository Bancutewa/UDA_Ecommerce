import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
// Import Axios for API calls
import axios from "axios";

// Set up the base URL for the backend API
const apiClient = axios.create({
  baseURL: "http://localhost:3000/api/v1", // Replace with your backend URL
  headers: {
    "Content-Type": "application/json",
  },
});

// Add TypeScript types for parameters
export const loginUser = async (
  email: string,
  password: string
): Promise<any> => {
  try {
    const response = await apiClient.post("/auth/login", { email, password });
    return response.data;
  } catch (error) {
    console.error("Login failed:", error);
    throw error;
  }
};

// Example: Function to fetch products
export const fetchProducts = async () => {
  try {
    const response = await apiClient.get("/products");
    return response.data;
  } catch (error) {
    console.error("Fetching products failed:", error);
    throw error;
  }
};

// Example: Function to add a product to the cart
export const addToCart = async (
  productId: string,
  quantity: number
): Promise<any> => {
  try {
    const response = await apiClient.post("/cart", { productId, quantity });
    return response.data;
  } catch (error) {
    console.error("Adding to cart failed:", error);
    throw error;
  }
};

// Example: Function to fetch the cart items
export const fetchCart = async (): Promise<any> => {
  try {
    const response = await apiClient.get("/cart");
    return response.data;
  } catch (error) {
    console.error("Fetching cart failed:", error);
    throw error;
  }
};

// Example: Function to place an order
export const placeOrder = async (orderDetails: any): Promise<any> => {
  try {
    const response = await apiClient.post('/orders', orderDetails);
    return response.data;
  } catch (error) {
    console.error('Placing order failed:', error);
    throw error;
  }
};

// Example: Function to fetch order history
export const fetchOrderHistory = async (): Promise<any> => {
  try {
    const response = await apiClient.get('/orders');
    return response.data;
  } catch (error) {
    console.error('Fetching order history failed:', error);
    throw error;
  }
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
