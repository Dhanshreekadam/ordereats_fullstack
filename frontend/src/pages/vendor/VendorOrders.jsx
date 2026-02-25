import { useState, useEffect } from 'react';
import orderService from '../../services/orderService';
import authService from '../../services/authService';
import { Check, X } from 'lucide-react';

const VendorOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        try {
            const user = authService.getCurrentUser();
            if (user && user.id) {
                const data = await orderService.getVendorOrders(user.id);
                setOrders(data);
            }
        } catch (error) {
            console.error('Failed to load orders', error);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (orderId, status) => {
        try {
            await orderService.updateOrderStatus(orderId, status);
            // Optimistic update
            setOrders(orders.map(o => o.id === orderId ? { ...o, status } : o));
        } catch (error) {
            alert('Failed to update status');
        }
    };

    const handleRefresh = async () => {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 800));
        await loadOrders();
    };

    if (loading) return (
        <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
    );

    if (orders.length === 0) {
        return (
            <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-slate-100">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                    </svg>
                </div>
                <h3 className="text-lg font-semibold text-slate-800">No Active Orders</h3>
                <p className="text-slate-500 mt-1 mb-6">New orders will appear here automatically.</p>
                <button
                    onClick={handleRefresh}
                    className="px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors text-sm font-medium"
                >
                    Refresh List
                </button>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                <div>
                    <h2 className="text-xl font-bold text-slate-800">Recent Orders</h2>
                    <p className="text-sm text-slate-500 mt-1">Manage and track your incoming orders</p>
                </div>
                <button
                    onClick={handleRefresh}
                    className="p-2 text-slate-400 hover:text-primary transition-colors rounded-lg hover:bg-slate-50"
                    title="Refresh"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-slate-50/50">
                        <tr>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Order Details</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Amount</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {orders.map(order => (
                            <tr key={order.id} className="hover:bg-slate-50/50 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-sm">
                                            #{order.id}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-800 text-sm">
                                                {order.itemName || `Item #${order.itemId}`} <span className="text-slate-400 font-normal">x{order.quantity}</span>
                                            </p>
                                            <p className="text-xs text-slate-500 mt-0.5">
                                                Customer: <span className="font-medium text-slate-700">{order.userName || `User #${order.userId}`}</span>
                                            </p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="font-bold text-slate-800">₹{order.totalPrice.toFixed(2)}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                                        ${order.status === 'COMPLETED' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                                            order.status === 'ACCEPTED' ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' :
                                                order.status === 'REJECTED' ? 'bg-red-50 text-red-700 border border-red-100' :
                                                    'bg-amber-50 text-amber-700 border border-amber-100'
                                        }`}>
                                        {order.status === 'COMPLETED' && <Check className="w-3 h-3 mr-1" />}
                                        {order.status.toLowerCase()}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        {order.status === 'PENDING' && (
                                            <>
                                                <button
                                                    onClick={() => updateStatus(order.id, 'ACCEPTED')}
                                                    className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-sm text-xs font-semibold flex items-center gap-1.5"
                                                >
                                                    Accept
                                                </button>
                                                <button
                                                    onClick={() => updateStatus(order.id, 'REJECTED')}
                                                    className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition text-xs font-semibold"
                                                >
                                                    Reject
                                                </button>
                                            </>
                                        )}
                                        {/* Contact Button for Accepted/Completed/Pending */}
                                        <button
                                            onClick={() => {
                                                const contactInfo = `Customer: ${order.userName}\nEmail: ${order.userEmail || 'Not available'}\nPhone: ${order.userPhone || 'Not available'}`;
                                                alert(contactInfo);
                                                if (order.userPhone) window.location.href = `tel:${order.userPhone}`;
                                                else if (order.userEmail) window.location.href = `mailto:${order.userEmail}`;
                                            }}
                                            className="p-1.5 text-slate-400 hover:text-blue-500 transition-colors"
                                            title="Contact Customer"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                            </svg>
                                        </button>
                                        {order.status === 'ACCEPTED' && (
                                            <button
                                                onClick={() => updateStatus(order.id, 'COMPLETED')}
                                                className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition shadow-sm text-xs font-semibold flex items-center gap-1.5"
                                            >
                                                <Check className="w-3 h-3" /> Mark Ready
                                            </button>
                                        )}
                                        {['COMPLETED', 'REJECTED'].includes(order.status) && (
                                            <span className="text-xs text-slate-400 font-medium px-2">—</span>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default VendorOrders;
