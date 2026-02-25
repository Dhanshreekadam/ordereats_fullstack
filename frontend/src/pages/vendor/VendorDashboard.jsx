import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import orderService from '../../services/orderService';
import VendorAddItem from './VendorAddItem';
import VendorOrders from './VendorOrders';
import VendorItems from './VendorItems';

const VendorDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [stats, setStats] = useState({
        totalItems: 0,
        activeOrders: 0,
        totalRevenue: 0
    });

    const [recentOrders, setRecentOrders] = useState([]);

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            const data = await orderService.getVendorStats(user.id);
            setStats(data);

            // Fetch recent orders
            const orders = await orderService.getVendorOrders(user.id);
            // Sort by id desc and take top 5
            setRecentOrders(orders.sort((a, b) => b.id - a.id).slice(0, 5));
        } catch (error) {
            console.error("Failed to load stats", error);
        }
    };

    const tabs = [
        { id: 'overview', label: 'Overview' },
        { id: 'orders', label: 'Incoming Orders' },
        { id: 'menu', label: 'Menu Management' }
    ];

    return (
        //<div className="min-h-screen bg-slate-50 pb-12">
            <div className="min-h-screen bg-slate-50 pb-12 pt-24">

            {/* Premium Gradient Header */}
            <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 pt-12 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80')] opacity-5 bg-cover bg-center mix-blend-overlay"></div>
                <div className="absolute top-0 right-0 p-12 opacity-10">
                    <svg className="w-64 h-64 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"></path></svg>
                </div>

                <div className="relative max-w-7xl mx-auto text-center z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight font-display"
                    >
                        Vendor Portal
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="text-blue-100/80 text-lg max-w-2xl mx-auto font-light"
                    >
                        Manage your restaurant's performance and orders
                    </motion.p>

                    {/* Glass Tab Switcher */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-8 inline-flex p-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 shadow-2xl"
                    >
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`
                                    relative px-6 md:px-8 py-2.5 rounded-full text-sm font-semibold transition-all duration-300
                                    ${activeTab === tab.id ? 'text-blue-900' : 'text-blue-100/70 hover:text-white hover:bg-white/5'}
                                `}
                            >
                                {activeTab === tab.id && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute inset-0 bg-white rounded-full shadow-lg"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <span className="relative z-10">{tab.label}</span>
                            </button>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Main Content Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
                <AnimatePresence mode="wait">
                    {activeTab === 'overview' && (
                        <motion.div
                            key="overview"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            {/* Stats Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                                <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-6 border border-slate-100 flex items-center justify-between group hover:border-blue-200 transition-colors">
                                    <div>
                                        <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Total Menu Items</p>
                                        <h3 className="text-4xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{stats.totalItems}</h3>
                                    </div>
                                    <div className="h-12 w-12 icon-bg-blue rounded-xl flex items-center justify-center bg-blue-50 text-blue-600">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                                    </div>
                                </div>

                                <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-6 border border-slate-100 flex items-center justify-between group hover:border-green-200 transition-colors">
                                    <div>
                                        <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Active Orders</p>
                                        <h3 className="text-4xl font-bold text-slate-800 group-hover:text-green-600 transition-colors">{stats.activeOrders}</h3>
                                    </div>
                                    <div className="h-12 w-12 rounded-xl flex items-center justify-center bg-green-50 text-green-600">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    </div>
                                </div>

                                <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-6 border border-slate-100 flex items-center justify-between group hover:border-purple-200 transition-colors">
                                    <div>
                                        <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Total Revenue</p>
                                        <h3 className="text-4xl font-bold text-slate-800 group-hover:text-purple-600 transition-colors">₹{stats.totalRevenue.toFixed(2)}</h3>
                                    </div>
                                    <div className="h-12 w-12 rounded-xl flex items-center justify-center bg-purple-50 text-purple-600">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    </div>
                                </div>
                            </div>

                            {/* Recent Activity Table using Glass Style */}
                            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100">
                                <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
                                    <h3 className="text-lg font-bold text-slate-800">Recent Activity</h3>
                                    <button onClick={() => setActiveTab('orders')} className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">View All Orders &rarr;</button>
                                </div>
                                <div className="p-0">
                                    {recentOrders.length === 0 ? (
                                        <div className="p-12 text-center text-slate-400">
                                            No recent activity found.
                                        </div>
                                    ) : (
                                        <table className="w-full text-left">
                                            <thead className="bg-slate-50/50">
                                                <tr>
                                                    <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Order ID</th>
                                                    <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Customer</th>
                                                    <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                                                    <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Amount</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-100">
                                                {recentOrders.map((order) => (
                                                    <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                                                        <td className="px-8 py-4 text-slate-600 font-mono text-sm">#{order.id}</td>
                                                        <td className="px-8 py-4 text-slate-800 font-medium">{order.userName || 'Guest'}</td>
                                                        <td className="px-8 py-4">
                                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${order.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                                                                    order.status === 'ACCEPTED' ? 'bg-blue-100 text-blue-700' :
                                                                        order.status === 'COMPLETED' ? 'bg-green-100 text-green-700' :
                                                                            'bg-slate-100 text-slate-700'
                                                                }`}>
                                                                {order.status}
                                                            </span>
                                                        </td>
                                                        <td className="px-8 py-4 text-slate-800 font-bold text-right">₹{order.totalPrice?.toFixed(2)}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* Orders and Menu Tabs with Container */}
                    {activeTab !== 'overview' && (
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 min-h-[600px] border border-slate-100 overflow-hidden"
                        >
                            {activeTab === 'orders' ? <VendorOrders /> : <VendorItems />}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default VendorDashboard;
