import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, LogOut, Menu as MenuIcon, X, User } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem('user');
        setUser(null);
        navigate('/login');
    };

    const navLinks = [
        { name: 'Home', path: '/', roles: ['USER', 'ADMIN', 'VENDOR', 'GUEST'] },
        { name: 'Menu', path: '/menu', roles: ['USER', 'ADMIN', 'VENDOR'] },
        { name: 'My Orders', path: '/orders', roles: ['USER'] },
        { name: 'Dashboard', path: '/vendor', roles: ['VENDOR'] },
        { name: 'Admin', path: '/admin', roles: ['ADMIN'] },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-white/5 text-white h-24 font-sans transition-all duration-300">
            <div className="container mx-auto px-4 h-full flex items-center justify-between">
                {/* Brand */}
                <Link to="/" className="text-3xl font-normal tracking-wide flex items-center gap-2">
                    <span className="text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">OrderEats</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex h-full items-center ml-auto">
                    {navLinks.map((link) => (
                        (!link.roles || link.roles.includes('GUEST') || (user && link.roles.includes(user.role))) && (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`h-full flex items-center px-6 text-lg font-medium transition-colors relative ${isActive(link.path)
                                    ? 'text-[#D92424]'
                                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                {link.name}
                                {isActive(link.path) && (
                                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-0.5 bg-[#D92424] shadow-[0_0_10px_rgba(217,36,36,0.5)]"></div>
                                )}
                            </Link>
                        )
                    ))}

                    {/* User Actions */}
                    {user ? (
                        <>
                            {user.role === 'USER' && (
                                <Link
                                    to="/cart"
                                    className={`h-full flex items-center px-5 transition-colors ${isActive('/cart') ? 'text-[#D92424]' : 'text-gray-300 hover:bg-white/5'
                                        }`}
                                >
                                    <ShoppingCart className="w-5 h-5" />
                                </Link>
                            )}

                            {/* Profile Dropdown Trigger */}
                            <div className="h-full flex items-center px-5 border-l border-white/10 relative group cursor-pointer hover:bg-white/5">
                                <div className="flex items-center gap-2">
                                    <User className="w-5 h-5 text-gray-300" />
                                    <span className="text-lg font-medium">{user.name}</span>
                                </div>

                                {/* Dropdown for Logout */}
                                <div className="absolute top-full right-0 w-48 bg-white text-gray-800 shadow-xl py-2 rounded-b-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                                    <button
                                        onClick={handleLogout}
                                        className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2 text-red-600"
                                    >
                                        <LogOut className="w-4 h-4" /> Logout
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="h-full flex items-center px-6 text-lg font-medium text-gray-300 hover:text-white hover:bg-white/10">
                                Login
                            </Link>
                            <Link to="/register" className="h-full flex items-center px-6 text-lg font-medium text-gray-300 hover:text-white hover:bg-white/10">
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white p-2"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X /> : <MenuIcon />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-[#1a1a1a] border-t border-white/10"
                    >
                        <div className="flex flex-col">
                            {navLinks.map((link) => (
                                (!link.roles || link.roles.includes('GUEST') || (user && link.roles.includes(user.role))) && (
                                    <Link
                                        key={link.path}
                                        to={link.path}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={`px-6 py-4 text-sm font-medium border-b border-white/5 ${isActive(link.path) ? 'text-[#D92424] bg-white/5' : 'text-gray-300'
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                )
                            ))}
                            {user ? (
                                <button
                                    onClick={() => {
                                        handleLogout();
                                        setMobileMenuOpen(false);
                                    }}
                                    className="px-6 py-4 text-sm font-medium text-red-400 text-left hover:bg-white/5 w-full"
                                >
                                    Logout ({user.name})
                                </button>
                            ) : (
                                <>
                                    <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="px-6 py-4 text-sm font-medium text-gray-300 border-b border-white/5">Login</Link>
                                    <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="px-6 py-4 text-sm font-medium text-gray-300">Sign Up</Link>
                                </>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
