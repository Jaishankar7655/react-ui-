import React from 'react';
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Checkout = () => {
    const { cart, cartTotal } = useCart();

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <div className="container mx-auto px-4 py-12 flex-1">
                <h1 className="text-3xl font-bold mb-8">Checkout</h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Shipping Form */}
                    <div>
                        <h2 className="text-xl font-semibold mb-6">Shipping Information</h2>
                        <form className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="First Name" className="p-3 border border-grey-300 rounded w-full" />
                                <input type="text" placeholder="Last Name" className="p-3 border border-grey-300 rounded w-full" />
                            </div>
                            <input type="email" placeholder="Email Address" className="p-3 border border-grey-300 rounded w-full" />
                            <input type="text" placeholder="Address" className="p-3 border border-grey-300 rounded w-full" />
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="City" className="p-3 border border-grey-300 rounded w-full" />
                                <input type="text" placeholder="Postal Code" className="p-3 border border-grey-300 rounded w-full" />
                            </div>
                            <input type="text" placeholder="Country" className="p-3 border border-grey-300 rounded w-full" />

                            <h2 className="text-xl font-semibold mt-8 mb-6">Payment Details</h2>
                            <input type="text" placeholder="Card Number" className="p-3 border border-grey-300 rounded w-full" />
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="MM/YY" className="p-3 border border-grey-300 rounded w-full" />
                                <input type="text" placeholder="CVC" className="p-3 border border-grey-300 rounded w-full" />
                            </div>

                            <button type="submit" className="w-full btn btn-primary py-4 mt-6 text-lg">
                                Pay ${cartTotal.toFixed(2)}
                            </button>
                        </form>
                    </div>

                    {/* Order Summary */}
                    <div className="bg-grey-50 p-8 rounded-lg h-fit">
                        <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
                        <div className="space-y-4 mb-6">
                            {cart.map((item) => (
                                <div key={item.id} className="flex justify-between items-center">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-16 bg-grey-200 rounded overflow-hidden">
                                            <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm">{item.title}</p>
                                            <p className="text-xs text-grey-500">Qty: {item.quantity}</p>
                                        </div>
                                    </div>
                                    <p className="font-medium">{item.price}</p>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-grey-200 pt-4 space-y-2">
                            <div className="flex justify-between text-grey-600">
                                <span>Subtotal</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-grey-600">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="flex justify-between text-xl font-bold mt-4 pt-4 border-t border-grey-200">
                                <span>Total</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Checkout;
