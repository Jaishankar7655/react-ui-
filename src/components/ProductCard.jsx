import React from 'react';
import { Plus } from 'lucide-react';

const ProductCard = ({ title, price, image }) => {
    return (
        <div className="group cursor-pointer">
            <div className="relative aspect-[3/4] bg-grey-100 mb-4 overflow-hidden rounded-md">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                />
                <button className="absolute bottom-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md transition-transform duration-200 hover:scale-110 active:scale-95">
                    <Plus size={20} className="text-black" />
                </button>
            </div>
            <div>
                <h3 className="text-base font-medium mb-1">{title}</h3>
                <p className="text-grey-600 font-semibold">{price}</p>
            </div>
        </div>
    );
};

export default ProductCard;
