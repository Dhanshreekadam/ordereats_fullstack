import { useState, useEffect } from 'react';
import authService from '../services/authService';
import api from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, RefreshCw, ShoppingBag } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const UserOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        try {
            const user = authService.getCurrentUser();
            if (!user) return;

            let backendOrders = [];
            try {
                const response = await api.get(`/orders/user/${user.id}`);
                backendOrders = response.data.sort((a, b) => b.id - a.id);
            } catch (err) {
                console.log("Backend orders not available");
            }

            const cart = JSON.parse(localStorage.getItem('cart') || '[]');

            // ✅ FIXED MAPPING
            const cartOrders = cart.map((item, index) => ({
                id: `cart-${index}`,
                itemName: item.itemName,        // ✅ FIX
                itemImageUrl: item.imageUrl,    // ✅ FIX
                quantity: item.quantity,
                totalPrice: item.totalPrice,    // ✅ FIX
                status: 'CART',
                createdAt: new Date()
            }));

            const allOrders = [...cartOrders, ...backendOrders];
            setOrders(allOrders);

        } catch (error) {
            console.error('Failed to load user orders', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const handleRefresh = () => {
        setRefreshing(true);
        loadOrders();
    };

    // ✅ DELETE FUNCTION
    const handleDelete = (orderId) => {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');

        const updatedCart = cart.filter((item, index) => `cart-${index}` !== orderId);

        localStorage.setItem('cart', JSON.stringify(updatedCart));

        loadOrders();
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'COMPLETED': return 'bg-green-100 text-green-700 border-green-200';
            case 'ACCEPTED': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'PENDING': return 'bg-amber-100 text-amber-700 border-amber-200';
            case 'CART': return 'bg-purple-100 text-purple-700 border-purple-200';
            default: return 'bg-slate-100 text-slate-700 border-slate-200';
        }
    };

    if (loading && !refreshing) {
        return (
            <div className="pt-24 flex justify-center items-center min-h-[60vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (!loading && orders.length === 0) {
        return (
            <div className="pt-24 min-h-[calc(100vh-96px)] flex flex-col items-center justify-center p-6">
                <div className="text-center max-w-md">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Package className="w-10 h-10 text-text-muted" />
                    </div>
                    <h2 className="text-2xl font-bold text-text-main mb-2">No Orders Yet</h2>
                    <p className="text-text-muted mb-8">You haven't placed any orders. Start exploring our menu!</p>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 pt-24">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-text-main">
                    Your Orders
                    <span className="text-base font-normal text-text-muted ml-3">({orders.length})</span>
                </h1>
                <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleRefresh}
                    icon={RefreshCw}
                    className={refreshing ? 'animate-spin' : ''}
                >
                    Refresh
                </Button>
            </div>

            <div className="space-y-4">
                <AnimatePresence>
                    {orders.map((order, index) => (
                        <motion.div
                            key={order.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <Card className="p-6 flex flex-col md:flex-row justify-between gap-4">
                                <div className="flex gap-4">
                                    <div className="w-16 h-16 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0 border">
                                        {order.itemImageUrl ? (
                                            <img
                                                src={order.itemImageUrl}
                                                alt={order.itemName}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-slate-300">
                                                <ShoppingBag className="w-8 h-8" />
                                            </div>
                                        )}
                                    </div>

                                    <div>
                                        <div className="flex gap-2 mb-1">
                                            <h3 className="text-lg font-bold text-black">
                                                {order.itemName || "Food Item"}
                                            </h3>

                                            <span className={`px-2 py-1 rounded-full text-xs font-bold border ${getStatusColor(order.status)}`}>
                                                {order.status}
                                            </span>
                                        </div>

                                        <p className="text-sm text-gray-500">
                                            Qty: {order.quantity}
                                        </p>

                                        <p className="text-xs text-gray-400">
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <span className="text-xl font-bold text-black">
                                        ₹{order.totalPrice?.toFixed(2)}
                                    </span>

                                    {order.status === 'CART' && (
                                        <button
                                            onClick={() => handleDelete(order.id)}
                                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm"
                                        >
                                            Delete
                                        </button>
                                    )}
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default UserOrders;