import { useState, useEffect } from 'react';
import itemService from '../services/itemService';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Plus } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const Menu = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadItems();
    }, []);

    const loadItems = async () => {
        try {
            const data = await itemService.getAllItems();
            setItems(data);
            setLoading(false);
        } catch (err) {
            setError('Failed to load menu items');
            setLoading(false);
        }
    };

    // ✅ FIXED FUNCTION (only change here)
    const handleAddToCart = (item) => {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');

        const existingItemIndex = cart.findIndex(cartItem => cartItem.id === item.id);

        if (existingItemIndex > -1) {
            cart[existingItemIndex].quantity += 1;
        } else {
            cart.push({
                id: item.id,
                itemName: item.name,
                totalPrice: item.price,
                quantity: 1,
                imageUrl: item.imageUrl // 🔥 IMPORTANT FIX
            });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        window.dispatchEvent(new Event('storage'));

        alert(`${item.name} added to cart!`);
    };

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex justify-center items-center min-h-[60vh] text-red-500 font-medium">
                {error}
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 pt-24">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <p className="text-white/70">
                        Discover our delicious selection of premium dishes.
                    </p>
                </div>

                <div className="flex items-center gap-2 w-full md:w-auto">
                    <div className="relative w-full md:w-64">
                        <Input
                            placeholder="Search items..."
                            icon={Search}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Button variant="secondary" size="md" icon={Filter}>
                        Filter
                    </Button>
                </div>
            </div>

            {filteredItems.length === 0 ? (
                <div className="text-center py-20 bg-slate-50 rounded-2xl">
                    <p className="text-text-muted text-lg">
                        No items match your search.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    <AnimatePresence>
                        {filteredItems.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Card hover className="h-full flex flex-col">
                                    <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                                        {item.imageUrl ? (
                                            <img
                                                src={item.imageUrl}
                                                alt={item.name}
                                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                            />
                                        ) : (
                                            <div className="absolute inset-0 flex items-center justify-center text-slate-300 bg-slate-50">
                                                <span className="text-4xl font-light opacity-20">
                                                    Coming Soon
                                                </span>
                                            </div>
                                        )}

                                        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-primary shadow-sm">
                                            ₹{item.price.toFixed(2)}
                                        </div>
                                    </div>

                                    <div className="p-5 flex flex-col flex-1">
                                        <div className="flex-1">
                                            <h3 className="font-bold text-lg text-text-main mb-1">
                                                {item.name}
                                            </h3>
                                        </div>

                                        {JSON.parse(localStorage.getItem('user'))?.role !== 'VENDOR' && (
                                            <Button
                                                onClick={() => handleAddToCart(item)}
                                                className="w-full justify-center"
                                                icon={Plus}
                                            >
                                                Add to Cart
                                            </Button>
                                        )}
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
};

export default Menu;