import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Search, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useSearch } from '../context/SearchContext';
import { Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const { cart, setIsCartOpen } = useCart();
    const { searchQuery, setSearchQuery } = useSearch();
    const navigate = useNavigate();

    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    // Lock body scroll when search is open
    useEffect(() => {
        if (isSearchOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isSearchOpen]);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        setIsSearchOpen(false);
        navigate('/');
    };

    const filteredSuggestions = searchQuery
        ? products.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 4)
        : [];

    return (
        <>
            <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-grey-100 py-6">
                <div className="container mx-auto px-4 flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="text-2xl font-bold tracking-tighter">
                        MONOCHROME.
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-8">
                        <Link to="/" className="text-sm font-medium hover:text-grey-600 transition-colors">Shop</Link>
                        <a href="#" className="text-sm font-medium hover:text-grey-600 transition-colors">New Arrivals</a>
                        <a href="#" className="text-sm font-medium hover:text-grey-600 transition-colors">Collections</a>
                        <a href="#" className="text-sm font-medium hover:text-grey-600 transition-colors">About</a>
                    </div>

                    {/* Icons */}
                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => setIsSearchOpen(true)}
                            aria-label="Search"
                            className="hover:text-grey-600 transition-colors"
                        >
                            <Search size={20} />
                        </button>

                        <button
                            onClick={() => setIsCartOpen(true)}
                            aria-label="Cart"
                            className="relative hover:text-grey-600 transition-colors"
                        >
                            <ShoppingBag size={20} />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-3.5 h-3.5 rounded-full flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                        <button
                            className="md:hidden hover:text-grey-600 transition-colors"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            aria-label="Menu"
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="absolute top-full left-0 w-full bg-white border-b border-grey-100 p-8 flex flex-col gap-6 items-center shadow-lg md:hidden">
                        <Link to="/" className="text-lg font-medium hover:text-grey-600 transition-colors">Shop</Link>
                        <a href="#" className="text-lg font-medium hover:text-grey-600 transition-colors">New Arrivals</a>
                        <a href="#" className="text-lg font-medium hover:text-grey-600 transition-colors">Collections</a>
                        <a href="#" className="text-lg font-medium hover:text-grey-600 transition-colors">About</a>
                    </div>
                )}
            </nav>

            {/* Full Screen Search Overlay */}
            {isSearchOpen && (
                <div className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-xl animate-in fade-in duration-200">
                    <div className="container mx-auto px-4 py-6 h-full flex flex-col">
                        <div className="flex justify-end mb-8">
                            <button
                                onClick={() => setIsSearchOpen(false)}
                                className="p-2 hover:bg-grey-100 rounded-full transition-colors"
                            >
                                <X size={32} />
                            </button>
                        </div>

                        <div className="max-w-3xl mx-auto w-full flex-1 flex flex-col">
                            <form onSubmit={handleSearchSubmit} className="relative mb-12">
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    autoFocus
                                    className="w-full text-3xl md:text-5xl font-bold border-b-2 border-black py-4 bg-transparent focus:outline-none placeholder:text-grey-300"
                                />
                                <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 p-2">
                                    <ArrowRight size={32} />
                                </button>
                            </form>

                            {searchQuery && (
                                <div className="animate-in slide-in-from-bottom-4 duration-300">
                                    <h3 className="text-sm font-semibold text-grey-500 uppercase tracking-wider mb-6">
                                        Suggestions
                                    </h3>
                                    {filteredSuggestions.length > 0 ? (
                                        <div className="grid gap-4">
                                            {filteredSuggestions.map(product => (
                                                <div
                                                    key={product.id}
                                                    onClick={() => {
                                                        setSearchQuery(product.title);
                                                        setIsSearchOpen(false);
                                                        navigate('/');
                                                    }}
                                                    className="flex items-center gap-4 p-4 hover:bg-grey-50 rounded-lg cursor-pointer transition-colors group"
                                                >
                                                    <div className="w-16 h-20 bg-grey-100 rounded overflow-hidden">
                                                        <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-medium text-lg group-hover:underline">{product.title}</h4>
                                                        <p className="text-grey-500">{product.price}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-grey-500">No products found matching "{searchQuery}"</p>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;
