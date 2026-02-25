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
        window.dispatchEvent(new Event('storage')); // Notify other components if they listen
    };

    const calculateTotal = () => {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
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
        // paymentDetails contains { method, status, transactionId }
        await placeOrders(paymentDetails);
    };

    const placeOrders = async (paymentDetails) => {
        const user = authService.getCurrentUser();
        setLoading(true);
        const successfulOrders = [];
        const failedOrders = [];

        try {
            // Since backend supports single item orders, we loop through
            for (const item of cart) {
                const orderData = {
                    userId: user.id,
                    vendorId: item.vendorId, // Backend handles null/undefined by looking up item
                    itemId: item.id,
                    quantity: item.quantity,
                    totalPrice: item.price * item.quantity,
                    status: 'PENDING',
                    paymentStatus: paymentDetails.status,
                    paymentMethod: paymentDetails.method
                };

                console.log('DEBUG: Placing order with data:', orderData);

                try {
                    const response = await orderService.placeOrder(orderData);
                    console.log('DEBUG: Order placed successfully:', response);
                    successfulOrders.push(response);
                } catch (err) {
                    console.error('DEBUG: Failed to place order for item:', item.name, err);
                    failedOrders.push(item);
                }
            }

            if (successfulOrders.length > 0) {
                // Clear cart only if at least one order succeeded
                // Ideally, we should only remove successful items, but for now wipe logic is simple
                localStorage.removeItem('cart');
                setCart([]);

                alert(`Payment Successful! Placed ${successfulOrders.length} orders. Check "My Orders" for details.`);
                navigate('/orders'); // Redirect to Orders page to verify visibility
            } else {
                alert('Failed to place orders after payment. Please contact support.');
            }

        } catch (error) {
            console.error('DEBUG: Critical error in place order flow:', error);
            alert('An unexpected error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (cart.length === 0) {
        return (
            <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center p-6 animate-enter">
                <div className="bg-white p-8 rounded-2xl shadow-premium text-center max-w-md w-full">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <ShoppingBag className="w-10 h-10 text-text-muted" />
                    </div>
                    <h2 className="text-2xl font-bold text-text-main mb-2">Your Cart is Empty</h2>
                    <p className="text-text-muted mb-8">Looks like you haven't added any delicious food yet.</p>
                    <Button onClick={() => navigate('/menu')} className="w-full">
                        Browse Menu
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12 lg:py-16 max-w-4xl">
            <h1 className="text-3xl font-bold font-sans text-text-main mb-8">Your Cart</h1>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-4">
                    <AnimatePresence>
                        {cart.map((item, index) => (
                            <motion.div
                                key={`${item.id}-${index}`}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                layout
                            >
                                <Card className="p-4 flex items-center gap-4">
                                    {/* Placeholder image if item has no image */}
                                    <div className="w-20 h-20 bg-slate-100 rounded-lg flex-shrink-0" />

                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg text-text-main">{item.name}</h3>
                                        <p className="text-text-muted text-sm">₹{item.price.toFixed(2)} x {item.quantity}</p>
                                    </div>

                                    <div className="flex flex-col items-end gap-2">
                                        <span className="font-bold text-lg text-primary">₹{(item.price * item.quantity).toFixed(2)}</span>
                                        <button
                                            onClick={() => removeFromCart(index)}
                                            className="text-text-muted hover:text-red-500 transition p-2 rounded-full hover:bg-red-50"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                <div className="lg:col-span-1">
                    <Card className="p-6 sticky top-24">
                        <h3 className="text-xl font-bold text-text-main mb-6">Order Summary</h3>

                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between text-text-muted">
                                <span>Subtotal</span>
                                <span>₹{calculateTotal().toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-text-muted">
                                <span>Service Fee</span>
                                <span>₹0.00</span>
                            </div>
                            <div className="h-px bg-slate-100 my-4" />
                            <div className="flex justify-between text-lg font-bold text-text-main">
                                <span>Total</span>
                                <span className="text-primary">₹{calculateTotal().toFixed(2)}</span>
                            </div>
                        </div>

                        <Button
                            onClick={handleCheckoutClick}
                            disabled={loading}
                            className="w-full py-3 text-lg"
                        >
                            {loading ? 'Processing...' : (
                                <span className="flex items-center justify-center gap-2">
                                    Checkout <ArrowRight className="w-5 h-5" />
                                </span>
                            )}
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
