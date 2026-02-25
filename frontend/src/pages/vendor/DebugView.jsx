import { useState, useEffect } from 'react';
import itemService from '../../services/itemService';
import orderService from '../../services/orderService';
import authService from '../../services/authService';

const DebugView = () => {
    const [debugData, setDebugData] = useState({
        items: [],
        orders: [],
        allItems: [],
        user: null,
        loading: true,
        error: null
    });

    const loadDebugData = async () => {
        const newData = { ...debugData, loading: false, error: null };
        const user = authService.getCurrentUser();
        newData.user = user;

        // 1. Try Fetching Vendor Items
        try {
            newData.items = await itemService.getVendorItems(user.id);
        } catch (err) {
            newData.items = { error: err.response?.data || err.message };
        }

        // 2. Try Fetching Vendor Orders
        try {
            newData.orders = await orderService.getVendorOrders(user.id);
        } catch (err) {
            newData.orders = { error: err.response?.data || err.message };
        }

        // 3. Try Fetching ALL Items (to see if system is working at all)
        try {
            newData.allItems = await itemService.getAllItems();
        } catch (err) {
            newData.allItems = { error: err.response?.data || err.message };
        }

        setDebugData(newData);
    };

    useEffect(() => {
        loadDebugData();
    }, []);

    if (debugData.loading) return <div className="p-4">Loading Debug Data...</div>;

    return (
        <div className="p-4 bg-slate-900 text-green-400 font-mono text-xs rounded-lg overflow-auto max-h-[500px]">
            <h3 className="text-xl font-bold text-white mb-4">System Debugger</h3>

            {debugData.error && (
                <div className="p-2 bg-red-900 text-white mb-4 border border-red-500">
                    ERROR: {debugData.error}
                </div>
            )}

            <div className="mb-4 text-white">
                <strong>Current User:</strong> ID: {debugData.user?.id}, Role: {debugData.user?.role}
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="border border-green-800 p-2">
                    <h4 className="text-white font-bold border-b border-green-800 mb-2">My Items (Vendor ID: {debugData.user?.id})</h4>
                    <pre>{JSON.stringify(debugData.items, null, 2)}</pre>
                </div>

                <div className="border border-green-800 p-2">
                    <h4 className="text-white font-bold border-b border-green-800 mb-2">My Order Requests</h4>
                    <pre>{JSON.stringify(debugData.orders, null, 2)}</pre>
                </div>
            </div>

            <div className="mt-4 border border-blue-900 p-2 text-blue-300">
                <h4 className="text-white font-bold border-b border-blue-900 mb-2">ALL SYSTEM ITEMS (Check for ID/Vendor Mismatches)</h4>
                <pre>{JSON.stringify(debugData.allItems, null, 2)}</pre>
            </div>

            <div className="flex gap-4 mt-4">
                <button
                    onClick={loadDebugData}
                    className="px-4 py-2 bg-green-700 text-white rounded hover:bg-green-600"
                >
                    Refresh Debug Data
                </button>

                <button
                    onClick={async () => {
                        if (confirm("Are you sure? This will delete ALL your items.")) {
                            try {
                                const user = authService.getCurrentUser();
                                await itemService.clearVendorItems(user.id);
                                alert("Items cleared! Refreshing...");
                                loadDebugData();
                            } catch (e) {
                                console.error(e);
                                let errorMsg = "Unknown Error";
                                if (e.response && e.response.data) {
                                    if (typeof e.response.data === 'object') {
                                        errorMsg = JSON.stringify(e.response.data);
                                    } else {
                                        errorMsg = e.response.data;
                                    }
                                } else if (e.message) {
                                    errorMsg = e.message;
                                }
                                alert(`Failed to clear items: ${errorMsg}`);
                            }
                        }
                    }}
                    className="px-4 py-2 bg-red-700 text-white rounded hover:bg-red-600"
                >
                    DELETE ALL MY ITEMS (Fix Corruption)
                </button>
            </div>
        </div>
    );
};

export default DebugView;
