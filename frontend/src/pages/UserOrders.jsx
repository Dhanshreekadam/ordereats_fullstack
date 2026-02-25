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
            if (!user) return; // Should likely redirect to login if not found

            const response = await api.get(`/orders/user/${user.id}`);
            // Sort orders by ID desc (newest first)
            const sortedOrders = response.data.sort((a, b) => b.id - a.id);
            setOrders(sortedOrders);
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

    const getStatusColor = (status) => {
        switch (status) {
            case 'COMPLETED': return 'bg-green-100 text-green-700 border-green-200';
            case 'ACCEPTED': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'PENDING': return 'bg-amber-100 text-amber-700 border-amber-200';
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
            
  <div className="pt-24 min-h-[calc(100vh-96px)] flex flex-col items-center justify-center p-6 animate-enter">

                <div className="text-center max-w-md">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Package className="w-10 h-10 text-text-muted" />
                    </div>
                    <h2 className="text-2xl font-bold text-text-main mb-2">No Orders Yet</h2>
                    <p className="text-text-muted mb-8">You haven't placed any orders. Start exploring our menu!</p>
                    {/* Add a button to navigate to menu here if you want? */}
                </div>
            </div>
        );
    }

    return (
<div className="container mx-auto px-4 pt-24">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold font-sans text-text-main">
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
                                    <div className="w-16 h-16 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0 border border-slate-200">
                                        {order.itemImageUrl ? (
                                            <img src={order.itemImageUrl} alt={order.itemName} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-slate-300">
                                                <ShoppingBag className="w-8 h-8" />
                                            </div>
                                        )}
                                    </div>
                                    <div>
                                        <div className="flex flex-col md:flex-row md:items-center gap-2 mb-1">
                                            <h3 className="font-bold text-lg text-text-main">
                                                {order.itemName || `Order #${order.id}`}
                                            </h3>
                                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold w-fit border ${getStatusColor(order.status)}`}>
                                                {order.status}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-4 text-text-muted text-sm">
                                            <span>Qty: {order.quantity} &bull; Ordered on {new Date(order.createdAt || Date.now()).toLocaleDateString()}</span>
                                            <button
                                                onClick={() => {
                                                    const contactInfo = `Vendor: ${order.vendorName}\nEmail: ${order.vendorEmail || 'Not available'}\nPhone: ${order.vendorPhone || 'Not available'}`;
                                                    alert(contactInfo);
                                                    if (order.vendorPhone) window.location.href = `tel:${order.vendorPhone}`;
                                                    else if (order.vendorEmail) window.location.href = `mailto:${order.vendorEmail}`;
                                                }}
                                                className="flex items-center gap-1 text-primary hover:underline text-xs font-semibold"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                </svg>
                                                Contact Vendor
                                            </button>
                                        </div>
                                        <p className="text-xs text-gray-400 mt-1">Order ID: #{order.id}</p>
                                    </div>
                                </div>
                                <div className="flex items-center justify-end">
                                    <span className="text-xl font-bold text-text-main">
                                        ₹{order.totalPrice?.toFixed(2)}
                                    </span>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div >
    );
};

export default UserOrders;
