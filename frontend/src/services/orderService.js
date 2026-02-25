import api from './api';

const orderService = {
    // Backend only supports single item orders currently
    placeOrder: async (orderData) => {
        const response = await api.post('/orders', orderData);
        return response.data;
    },

    getVendorOrders: async (vendorId) => {
        const response = await api.get(`/orders/vendor/${vendorId}`);
        return response.data;
    },

    getVendorStats: async (vendorId) => {
        const response = await api.get(`/orders/vendor/${vendorId}/stats`);
        return response.data;
    },

    updateOrderStatus: async (orderId, status) => {
        const response = await api.put(`/orders/${orderId}/status?status=${status}`);
        return response.data;
    }
};

export default orderService;
