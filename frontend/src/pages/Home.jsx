import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Clock, ShieldCheck } from 'lucide-react';
import Button from '../components/ui/Button';

const Home = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    const getHeroButton = () => {
        if (user?.role === 'VENDOR') {
            return (
                <button onClick={() => navigate('/vendor')} className="btn-primary-red">
                    Go to Dashboard <ArrowRight className="w-5 h-5 ml-2 inline-block" />
                </button>
            );
        }
        if (user?.role === 'ADMIN') {
            return (
                <button onClick={() => navigate('/admin')} className="btn-primary-red">
                    Go to Admin Panel <ArrowRight className="w-5 h-5 ml-2 inline-block" />
                </button>
            );
        }
        return (
            <button onClick={() => navigate('/menu')} className="btn-primary-red">
                View Menu
            </button>
        );
    };

    return (
        
        
        <div className="min-h-screen bg-[#111111] overflow-x-hidden">
           { /* Hero Section */}
              <div className="pt-20">


<section className="relative flex items-start">


                {/* Background decorative elements */}
                <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#1a1a1a] to-transparent z-0 pointer-events-none" />

                <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-left"
                    >
                            <h1 className="text-4xl md:text-6xl font-playfair font-bold text-white leading-[1.1] mb-6">

                            it's not just <br />
                            Food, It's an <br />
                            Experience.
                        </h1>

                        <div className="flex flex-wrap gap-4 items-center mt-6">
                            {getHeroButton()}
                            {/* <button className="btn-outline-white">
                                Book A Table
                            </button> */}
                        </div>

                        <div className="mt-8 flex items-center gap-4">
                            
                            <div className="flex -space-x-3">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="w-8 h-8 rounded-full border-2 border-[#111111] bg-gray-600 overflow-hidden">
                                        <img src={`https://i.pravatar.cc/150?img=${i + 10}`} alt="User" />
                                    </div>
                                ))}
                            </div>
                            <div className="text-sm text-gray-400">
                                <span className="text-white font-bold flex items-center gap-1">
                                    <Star className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                                    4.9
                                </span>
                                from 200+ reviews
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, rotate: 20 }}
                        animate={{ opacity: 1, rotate: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="relative hidden md:block"
                    >
                        <div className="w-[400px] h-[400px] lg:w-[500px] lg:h-[500px] bg-white/5 rounded-full flex items-center justify-center relative backdrop-blur-sm border border-white/5 ml-auto">
                            <div className="w-[85%] h-[85%] rounded-full overflow-hidden shadow-2xl relative z-10">
                                <img
                                    src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2680&auto=format&fit=crop"
                                    alt="Delicious Food"
                                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700 ease-out"
                                />
                            </div>

                            {/* Floating elements */}
                            <motion.div
                                animate={{ y: [0, -20, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                className="absolute -left-10 top-1/4 z-20"
                            >
                                <img src="https://images.unsplash.com/photo-1518843875459-f738682238a6?q=80&w=200&auto=format&fit=crop" alt="Leaf" className="w-16 h-16 object-contain drop-shadow-2xl rounded-full opacity-80" />
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
                
            </section>
            </div>

            {/* Popular Items Preview Section */}
            <section className="py-16 relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <h2 className="text-3xl font-playfair font-bold text-center text-white mb-10">
                        Popular Items
                    </h2>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            { name: "Pappardelle", desc: "With Vegetable", price: "₹35.00", img: "https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=1000&auto=format&fit=crop" },
                            { name: "Ravioli Stuffed", desc: "With Pesto Sauce", price: "₹35.00", img: "https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=1000&auto=format&fit=crop" },
                            { name: "Pappardelle", desc: "With Vegetable", price: "₹35.00", img: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=1000&auto=format&fit=crop" }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-[#1a1a1a] rounded-2xl p-5 text-center group hover:bg-[#222] transition-colors relative mt-12"
                            >
                                <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full shadow-xl overflow-hidden border-4 border-[#1a1a1a] group-hover:scale-110 transition-transform duration-300">
                                    <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="mt-16">
                                    <h3 className="text-xl font-playfair font-bold text-white mb-1">{item.name}</h3>
                                    <p className="text-gray-400 text-sm mb-3">{item.desc}</p>
                                    <div className="flex items-center justify-between mt-4">
                                        <span className="text-[#D92424] font-bold text-lg">{item.price}</span>
                                        <button className="bg-[#D92424] w-9 h-9 rounded-full flex items-center justify-center text-white hover:bg-[#b01e1e] transition-colors shadow-lg shadow-red-900/20">
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
