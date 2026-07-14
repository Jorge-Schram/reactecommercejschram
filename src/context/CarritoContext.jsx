import React, { useState, useContext, createContext } from 'react';

export const CartContext = createContext();

// Custom Hook (Consumer)
export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCarrito debe ser usado dentro de un CartProvider');
    }
    return context;
};

// Custom Context (Provider)
export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    const addToCart = (product, quantity) => {
        const itemInCart = cart.find(item => item.id === product.id);
        if (itemInCart) {
            const updatedCart = cart.map(item =>
            item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
            );
            setCart(updatedCart);
        } else {
            setCart(prevCart => [...prevCart, { ...product, quantity }]);
        }
    };

    const removeFromCart = (productId, quantity) => {
        const itemInCart = cart.find(item => item.id === productId);
        if (!itemInCart) return;

        if (itemInCart.quantity - quantity <= 0) {
            setCart(cart.filter(item => item.id !== productId));
        } else {
            setCart(cart.map(item =>
                item.id === productId
                ? { ...item, quantity: item.quantity - quantity }
                : item
            ));
        }
    };

    const clearCart = () => {
        setCart([]);
    };
    // total de productos
    const getCartQuantity = () => {
        return cart.reduce((acc, item) => acc + item.quantity, 0);
    };
    // total de precio
    const getCartTotal = () => {
        return cart.reduce((acc, item) => acc + item.precio * item.quantity, 0);
    };

    // Obtener la cantidad de un item específico
    const getCantidadActual = (productId) => {
        const item = cart.find(item => item.id === productId);
    return item ? item.quantity : 0;
    };

    return (<CartContext.Provider
        value={{ cart, addToCart, removeFromCart, clearCart, getCartQuantity, getCartTotal, getCantidadActual }}> {children}</CartContext.Provider>
    );
};