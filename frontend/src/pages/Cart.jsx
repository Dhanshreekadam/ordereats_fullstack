import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import orderService from '../services/orderService';
import authService from '../services/authService';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import PaymentModal from '../components/PaymentModal';

const Cart = () => {
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
        setCart(savedCart);
    }, []);

    const removeFromCart = (index) => {
        const newCart = [...cart];
        newCart.splice(index, 1);
        setCart(newCart);
        localStorage.setItem('cart', JSON.stringify(newCart));
        window.dispatchEvent(new Event('storage'));
    };

    // ✅ FIXED (supports both price & totalPrice)
    const calculateTotal = () => {
        return cart.reduce((total, item) =>
            total + (Number(item.totalPrice || item.price || 0) * item.quantity),
        0);
    };

    const handleCheckoutClick = () => {
        const user = authService.getCurrentUser();
        if (!user) {
            navigate('/login');
            return;
        }
        setIsPaymentModalOpen(true);
    };

    const handlePaymentSuccess = async (paymentDetails) => {
        await placeOrders(paymentDetails);
    };

    const placeOrders = async (paymentDetails) => {
        const user = authService.getCurrentUser();
        setLoading(true);
        const successfulOrders = [];

        try {
            for (const item of cart) {
                const orderData = {
                    userId: user.id,
                    vendorId: item.vendorId,
                    itemId: item.id,
                    quantity: item.quantity,
                    totalPrice: Number(item.totalPrice || item.price || 0) * item.quantity,
                    status: 'PENDING',
                    paymentStatus: paymentDetails.status,
                    paymentMethod: paymentDetails.method
                };

                try {
                    const response = await orderService.placeOrder(orderData);
                    successfulOrders.push(response);
                } catch (err) {
                    console.error('Order failed:', err);
                }
            }

            if (successfulOrders.length > 0) {
                localStorage.removeItem('cart');
                setCart([]);
                alert(`Payment Successful!`);
                navigate('/orders');
            } else {
                alert('Failed to place orders.');
            }

        } catch (error) {
            console.error(error);
            alert('Error occurred.');
        } finally {
            setLoading(false);
        }
    };

    if (cart.length === 0) {
        return (
            <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center p-6">
                <div className="bg-white p-8 rounded-2xl shadow text-center max-w-md w-full">
                    <ShoppingBag className="w-10 h-10 mx-auto mb-4 text-gray-400" />
                    <h2 className="text-2xl font-bold">Your Cart is Empty</h2>
                    <Button onClick={() => navigate('/menu')} className="mt-4 w-full">
                        Browse Menu
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl">
            <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-4">
                    <AnimatePresence>
                        {cart.map((item, index) => (
                            <motion.div key={index}>
                                <Card className="p-4 flex items-center gap-4">

                                    {/* ✅ IMAGE FIX */}
                                    <img
                                        src={item.imageUrl || item.image_url}
                                        alt={item.itemName}
                                        className="w-20 h-20 rounded-lg object-cover"
                                    />

                                    <div className="flex-1">
                                        {/* ✅ NAME FIX */}
                                        <h3 className="font-semibold text-lg">
                                            {item.itemName || item.name}
                                        </h3>

                                        {/* ✅ PRICE FIX */}
                                        <p>
                                            ₹{Number(item.totalPrice || item.price || 0).toFixed(2)} x {item.quantity}
                                        </p>
                                    </div>

                                    <div className="flex flex-col items-end gap-2">
                                        <span className="font-bold text-lg text-red-500">
                                            ₹{(Number(item.totalPrice || item.price || 0) * item.quantity).toFixed(2)}
                                        </span>

                                        <button
                                            onClick={() => removeFromCart(index)}
                                            className="text-gray-500 hover:text-red-500"
                                        >
                                            <Trash2 />
                                        </button>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                <div>
                    <Card className="p-6 sticky top-24">
                        <h3 className="text-xl font-bold mb-4">Order Summary</h3>

                        <p>Subtotal: ₹{calculateTotal().toFixed(2)}</p>
                        <p>Total: ₹{calculateTotal().toFixed(2)}</p>

                        <Button onClick={handleCheckoutClick} className="w-full mt-4">
                            Checkout
                        </Button>
                    </Card>
                </div>
            </div>

            <PaymentModal
                isOpen={isPaymentModalOpen}
                onClose={() => setIsPaymentModalOpen(false)}
                onPaymentSuccess={handlePaymentSuccess}
                amount={calculateTotal()}
            />
        </div>
    );
};

export default Cart;