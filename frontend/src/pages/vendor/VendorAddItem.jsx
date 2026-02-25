import { useState } from 'react';
import itemService from '../../services/itemService';
import authService from '../../services/authService';
import { motion } from 'framer-motion';
import { Image, DollarSign, Tag, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const VendorAddItem = ({ onItemAdded }) => {
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        description: '',
        available: true,
        imageUrl: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
    };

    const handleAvailabilityChange = (status) => {
        setFormData({ ...formData, available: status });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);

        const user = authService.getCurrentUser();

        if (!user || !user.id) {
            setMessage({ type: 'error', text: 'Error: User ID not found. Please logout and login again.' });
            setLoading(false);
            return;
        }

        try {
            const itemData = {
                ...formData,
                price: parseFloat(formData.price),
                vendorId: user.id
            };

            await itemService.addItem(itemData);
            setMessage({ type: 'success', text: 'Item added!' });
            setFormData({ name: '', price: '', description: '', available: true, imageUrl: '' });

            if (onItemAdded) {
                setTimeout(() => {
                    onItemAdded();
                    setMessage(null);
                }, 1500);
            }
        } catch (error) {
            console.error('Add Item Error:', error);
            const errorMessage = error.response?.data?.message || error.message || "Unknown Error";
            setMessage({ type: 'error', text: `Failed: ${errorMessage}` });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-[#FAEED1] p-6 rounded-3xl shadow-xl max-w-lg mx-auto relative overflow-hidden border-4 border-[#FAEED1]">
            <h2 className="text-2xl font-bold font-serif text-[#2D2D2D] mb-2 relative z-10 text-center">
                Add New Item
            </h2>

            <p className="text-[#5D4037] mb-4 text-center text-sm relative z-10 font-medium">
                Update your menu instantly.
            </p>

            {message && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-3 rounded-xl mb-4 flex items-center gap-2 shadow-sm text-sm ${message.type === 'success'
                        ? 'bg-[#E0F2F1] text-[#00695C] border border-[#B2DFDB]'
                        : 'bg-[#FFEBEE] text-[#C62828] border border-[#FFCDD2]'
                        }`}
                >
                    {message.type === 'success' ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                    <span className="font-bold">{message.text}</span>
                </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 relative z-10">

                <div className="h-px bg-[#D7CCC8] w-full mb-4"></div>

                <div className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="bg-[#FFCCBC]/30 p-1.5 rounded-xl">
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Item Name"
                                className="w-full bg-[#FFCCBC] border-none rounded-lg px-3 py-2 text-[#3E2723] placeholder-[#8D6E63] focus:ring-2 focus:ring-[#FF7043] focus:outline-none font-bold text-sm"
                                required
                            />
                        </div>
                        <div className="bg-[#FFCCBC]/30 p-1.5 rounded-xl">
                            <div className="relative">
                                <span className="absolute left-3 top-2 text-[#5D4037] font-bold text-sm">₹</span>
                                <input
                                    type="number"
                                    name="price"
                                    step="0.01"
                                    value={formData.price}
                                    onChange={handleChange}
                                    placeholder="Price"
                                    className="w-full bg-[#FFCCBC] border-none rounded-lg pl-6 pr-3 py-2 text-[#3E2723] placeholder-[#8D6E63] focus:ring-2 focus:ring-[#FF7043] focus:outline-none font-bold text-sm"
                                    required
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="block text-[#4E342E] font-bold text-sm">Availability</label>
                    <div className="flex gap-4">
                        <label className="flex items-center gap-1.5 cursor-pointer group">
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${formData.available ? 'border-[#FF7043] bg-[#FF7043]' : 'border-[#A1887F] bg-transparent'
                                }`}>
                                {formData.available && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                            </div>
                            <input
                                type="radio"
                                name="available_status"
                                checked={formData.available === true}
                                onChange={() => handleAvailabilityChange(true)}
                                className="hidden"
                            />
                            <span className={`font-bold text-sm ${formData.available ? 'text-[#BF360C]' : 'text-[#8D6E63] group-hover:text-[#5D4037]'}`}>Available</span>
                        </label>

                        <label className="flex items-center gap-1.5 cursor-pointer group">
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${!formData.available ? 'border-[#FF7043] bg-[#FF7043]' : 'border-[#A1887F] bg-transparent'
                                }`}>
                                {!formData.available && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                            </div>
                            <input
                                type="radio"
                                name="available_status"
                                checked={formData.available === false}
                                onChange={() => handleAvailabilityChange(false)}
                                className="hidden"
                            />
                            <span className={`font-bold text-sm ${!formData.available ? 'text-[#BF360C]' : 'text-[#8D6E63] group-hover:text-[#5D4037]'}`}>Sold Out</span>
                        </label>
                    </div>
                </div>

                <div className="bg-[#FFCCBC]/30 p-1.5 rounded-xl">
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="2"
                        placeholder="Description (Optional)"
                        className="w-full bg-[#FFCCBC] border-none rounded-lg px-3 py-2 text-[#3E2723] placeholder-[#8D6E63] focus:ring-2 focus:ring-[#FF7043] focus:outline-none font-medium resize-none text-sm"
                    ></textarea>
                </div>
                <div className="bg-[#FFCCBC]/30 p-1.5 rounded-xl">
                    <input
                        type="url"
                        name="imageUrl"
                        value={formData.imageUrl}
                        onChange={handleChange}
                        placeholder="Image URL (Optional)"
                        className="w-full bg-[#FFCCBC] border-none rounded-lg px-3 py-2 text-[#3E2723] placeholder-[#8D6E63] focus:ring-2 focus:ring-[#FF7043] focus:outline-none font-medium text-sm"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#FF7043] hover:bg-[#F4511E] text-white text-lg font-bold py-2.5 rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {loading ? (
                        <>
                            <Loader2 className="animate-spin w-5 h-5" /> Adding...
                        </>
                    ) : (
                        "Add to Menu"
                    )}
                </button>
            </form>
        </div>
    );
};

export default VendorAddItem;
