import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { useSearch } from '../context/SearchContext';
import { products } from '../data/products';

const Home = () => {
    const { addToCart } = useCart();
    const { searchQuery } = useSearch();

    const filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <Hero />

            <section className="container mx-auto px-4 py-24">
                <div className="flex justify-between items-end mb-12">
                    <h2 className="text-3xl font-bold">
                        {searchQuery ? `Search Results for "${searchQuery}"` : 'Latest Drops.'}
                    </h2>
                    {!searchQuery && <a href="#" className="font-medium underline hover:text-grey-600 transition-colors">View All</a>}
                </div>

                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {filteredProducts.map(product => (
                            <div key={product.id} onClick={() => addToCart(product)}>
                                <ProductCard {...product} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <p className="text-xl text-grey-500">No products found.</p>
                    </div>
                )}
            </section>

            <section className="bg-grey-50 py-24 px-4">
                <div className="container mx-auto max-w-3xl text-center">
                    <h2 className="text-3xl font-bold mb-6">Quality over Quantity.</h2>
                    <p className="text-grey-600 mb-10 text-lg leading-relaxed">
                        We believe in creating pieces that last. Our collection is crafted from sustainable materials
                        and designed to withstand the test of time, both in style and durability.
                    </p>
                    <button className="btn btn-secondary">Read Our Story</button>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Home;
