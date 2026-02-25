import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, Lock, CheckCircle, Loader2 } from 'lucide-react';

const PaymentModal = ({ isOpen, onClose, onPaymentSuccess, amount }) => {
    const [step, setStep] = useState('form'); // form, processing, success
    const [method, setMethod] = useState('card'); // card, cash
    const [cardData, setCardData] = useState({
        number: '',
        expiry: '',
        cvc: '',
        name: ''
    });

    // Reset state when modal opens
    useEffect(() => {
        if (isOpen) {
            setStep('form');
            setMethod('card');
            setCardData({ number: '', expiry: '', cvc: '', name: '' });
        }
    }, [isOpen]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        let formattedValue = value;

        // Simple formatting simulation
        if (name === 'number') {
            formattedValue = value.replace(/\D/g, '').substring(0, 16).replace(/(\d{4})/g, '$1 ').trim();
        } else if (name === 'expiry') {
            formattedValue = value.replace(/\D/g, '').substring(0, 4).replace(/(\d{2})(\d{1,2})/, '$1/$2');
        } else if (name === 'cvc') {
            formattedValue = value.replace(/\D/g, '').substring(0, 3);
        }

        setCardData({ ...cardData, [name]: formattedValue });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStep('processing');

        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        setStep('success');

        // Wait for success animation then trigger callback
        setTimeout(() => {
            onPaymentSuccess({
                method: method === 'card' ? 'CREDIT_CARD' : 'CASH',
                status: method === 'card' ? 'PAID' : 'PENDING',
                transactionId: method === 'card' ? 'TXN-' + Math.random().toString(36).substr(2, 9).toUpperCase() : 'COD-' + Math.random().toString(36).substr(2, 9).toUpperCase()
            });
            onClose();
        }, 1500);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-md overflow-hidden relative shadow-2xl"
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors z-10"
                    disabled={step === 'processing'}
                >
                    <X size={20} />
                </button>

                <div className="p-8">
                    {step === 'form' && (
                        <>
                            <div className="text-center mb-6">
                                <h2 className="text-2xl font-bold text-white mb-2">Checkout</h2>
                                <p className="text-zinc-400 text-sm">Total Amount: <span className="text-white font-bold">₹{amount.toFixed(2)}</span></p>
                            </div>

                            {/* Payment Method Tabs */}
                            <div className="flex bg-zinc-800 p-1 rounded-xl mb-6">
                                <button
                                    onClick={() => setMethod('card')}
                                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${method === 'card' ? 'bg-zinc-700 text-white shadow-sm' : 'text-zinc-400 hover:text-white'}`}
                                >
                                    Credit Card
                                </button>
                                <button
                                    onClick={() => setMethod('cash')}
                                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${method === 'cash' ? 'bg-zinc-700 text-white shadow-sm' : 'text-zinc-400 hover:text-white'}`}
                                >
                                    Cash on Delivery
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {method === 'card' ? (
                                    <>
                                        {/* Card Visual Simulation */}
                                        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-xl p-6 text-white shadow-lg mb-6 relative overflow-hidden">
                                            <div className="absolute top-0 right-0 p-4 opacity-20">
                                                <CreditCard size={64} />
                                            </div>
                                            <div className="mb-8">
                                                <div className="text-xs opacity-70 mb-1">Current Balance</div>
                                                <div className="text-xl font-mono font-bold">₹9,450.00</div>
                                            </div>
                                            <div className="font-mono text-lg tracking-wider mb-4 opacity-90">
                                                {cardData.number || '•••• •••• •••• ••••'}
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <div>
                                                    <div className="text-[10px] opacity-70 uppercase">Card Holder</div>
                                                    <div className="font-medium text-sm tracking-wide uppercase truncate max-w-[140px]">
                                                        {cardData.name || 'YOUR NAME'}
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="text-[10px] opacity-70 uppercase">Expires</div>
                                                    <div className="font-medium text-sm">{cardData.expiry || 'MM/YY'}</div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-xs font-medium text-zinc-400 mb-1.5 uppercase tracking-wide">Card Number</label>
                                                <div className="relative">
                                                    <CreditCard className="absolute left-3 top-2.5 text-zinc-500" size={16} />
                                                    <input
                                                        type="text"
                                                        name="number"
                                                        value={cardData.number}
                                                        onChange={handleInputChange}
                                                        placeholder="0000 0000 0000 0000"
                                                        className="w-full bg-zinc-800 border border-zinc-700 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-zinc-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all font-mono text-sm"
                                                        required
                                                    />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-xs font-medium text-zinc-400 mb-1.5 uppercase tracking-wide">Expiry Date</label>
                                                    <input
                                                        type="text"
                                                        name="expiry"
                                                        value={cardData.expiry}
                                                        onChange={handleInputChange}
                                                        placeholder="MM/YY"
                                                        className="w-full bg-zinc-800 border border-zinc-700 rounded-lg py-2.5 px-4 text-white placeholder-zinc-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all font-mono text-sm text-center"
                                                        required
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-medium text-zinc-400 mb-1.5 uppercase tracking-wide">CVC</label>
                                                    <div className="relative">
                                                        <Lock className="absolute left-3 top-2.5 text-zinc-500" size={16} />
                                                        <input
                                                            type="password"
                                                            name="cvc"
                                                            value={cardData.cvc}
                                                            onChange={handleInputChange}
                                                            placeholder="123"
                                                            className="w-full bg-zinc-800 border border-zinc-700 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-zinc-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all font-mono text-sm"
                                                            required
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-xs font-medium text-zinc-400 mb-1.5 uppercase tracking-wide">Cardholder Name</label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={cardData.name}
                                                    onChange={handleInputChange}
                                                    placeholder="JOHN DOE"
                                                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg py-2.5 px-4 text-white placeholder-zinc-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all text-sm uppercase"
                                                    required
                                                />
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <div className="text-center py-8">
                                        <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                            <div className="text-3xl">💵</div>
                                        </div>
                                        <h3 className="text-lg font-bold text-white mb-2">Pay on Delivery</h3>
                                        <p className="text-zinc-400 text-sm mb-6 max-w-xs mx-auto">
                                            Pay <span className="text-white font-bold">₹{amount.toFixed(2)}</span> with cash when your order arrives. Please keep exact change ready.
                                        </p>
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    className={`w-full font-bold py-3 rounded-xl shadow-lg transform hover:-translate-y-0.5 transition-all text-sm uppercase tracking-wide mt-4
                                        ${method === 'card'
                                            ? 'bg-[#D92424] hover:bg-[#b01e1e] text-white shadow-red-900/20'
                                            : 'bg-green-600 hover:bg-green-700 text-white shadow-green-900/20'
                                        }`}
                                >
                                    {method === 'card' ? `Pay ₹${amount.toFixed(2)}` : 'Place Order'}
                                </button>
                            </form>
                        </>
                    )}

                    {step === 'processing' && (
                        <div className="flex flex-col items-center justify-center py-12 text-center">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                className="mb-6"
                            >
                                <Loader2 size={48} className="text-indigo-500" />
                            </motion.div>
                            <h3 className="text-xl font-bold text-white mb-2">Processing Order...</h3>
                            <p className="text-zinc-400 text-sm">Please do not close this window.</p>
                        </div>
                    )}

                    {step === 'success' && (
                        <div className="flex flex-col items-center justify-center py-12 text-center">
                            <motion.div
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                                className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6"
                            >
                                <CheckCircle size={48} className="text-green-500" />
                            </motion.div>
                            <h3 className="text-2xl font-bold text-white mb-2">Order Confirmed!</h3>
                            <p className="text-zinc-400 text-sm">
                                {method === 'card' ? 'Payment processed successfully.' : 'Please pay cash on delivery.'}
                            </p>
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default PaymentModal;
