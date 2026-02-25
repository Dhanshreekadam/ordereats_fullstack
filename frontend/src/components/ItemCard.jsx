import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';

const ItemCard = ({ item, onAddToCart }) => {
    // Use item.imageUrl if available, otherwise use a placeholder
    const imageUrl = item.imageUrl || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80";

    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden transition-shadow hover:shadow-xl"
        >
            <div className="h-48 overflow-hidden">
                <img
                    src={imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                />
            </div>
            <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
                    <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded">
                         ₹{item.price.toFixed(2)}
                    </span>
                </div>
                <p className="text-gray-600 text-sm mb-4">
                    Delicious food item prepared fresh for you.
                </p>
                <div className="flex justify-between items-center">
                    <span className={`text-sm ${item.available ? 'text-green-600' : 'text-red-500'} font-medium`}>
                        {item.available ? 'Available' : 'Sold Out'}
                    </span>
                    <button
                        onClick={() => onAddToCart(item)}
                        disabled={!item.available}
                        className={`flex items-center space-x-1 px-4 py-2 rounded-lg text-white font-medium transition
                            ${item.available
                                ? 'bg-primary hover:bg-opacity-90'
                                : 'bg-gray-400 cursor-not-allowed'
                            }`}
                    >
                        <ShoppingCart className="w-4 h-4" />
                        <span>Add</span>
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default ItemCard;
