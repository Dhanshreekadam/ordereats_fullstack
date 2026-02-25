import api from './api';

const itemService = {
    getAllItems: async () => {
        const response = await api.get('/items');
        return response.data;
    },

    addItem: async (itemData) => {
        const response = await api.post('/items', itemData);
        return response.data;
    },

    getVendorItems: async (vendorId) => {
        const response = await api.get(`/items/vendor/${vendorId}`);
        return response.data;
    },

    clearVendorItems: async (vendorId) => {
        const response = await api.delete(`/items/vendor/${vendorId}`);
        return response.data;
    },

    deleteItem: async (itemId) => {
        const response = await api.delete(`/items/${itemId}`);
        return response.data;
    }
};

export default itemService;
