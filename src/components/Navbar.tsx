import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Home, Code, User, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ayseLogo from '../assets/ayse-logo.png';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    const navLinks = [
        { name: 'ANA SAYFA', path: '/', icon: <Home size={18} /> },
        { name: 'PROJELER', path: '/projects', icon: <Code size={18} /> },
        { name: 'HAKKIMDA', path: '/about', icon: <User size={18} /> },
        { name: 'İLETİŞİM', path: '/contact', icon: <Mail size={18} /> },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? 'bg-[#050505]/80 backdrop-blur-md border-b border-white/5 py-3'
                : 'bg-transparent py-5'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link
                        to="/"
                        className="flex items-center group"
                    >
                        <img
                            src={ayseLogo}
                            alt="Ayşe Altun Logo"
                            className="h-28 w-auto transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_25px_rgba(249,115,22,0.8)]"
                        />
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-10">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`group relative flex items-center space-x-2 text-sm font-black uppercase tracking-widest transition-colors ${location.pathname === link.path ? 'text-blue-500' : 'text-gray-400 hover:text-white'
                                    }`}
                            >
                                {link.icon}
                                <span>{link.name}</span>
                                {location.pathname === link.path && (
                                    <motion.div
                                        layoutId="activeNav"
                                        className="absolute -bottom-2 left-0 right-0 h-0.5 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    />
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-400 hover:text-white transition-colors focus:outline-none"
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Nav Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="md:hidden fixed inset-x-0 top-[73px] bg-[#050505]/95 backdrop-blur-2xl border-b border-white/5 overflow-hidden shadow-2xl"
                    >
                        <div className="flex flex-col space-y-2 px-6 py-10">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`flex items-center space-x-4 text-xl font-black uppercase tracking-widest p-4 rounded-2xl transition-all ${location.pathname === link.path
                                        ? 'bg-blue-600/10 text-blue-500'
                                        : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                        }`}
                                >
                                    <span className={location.pathname === link.path ? 'text-blue-500' : 'text-gray-500'}>
                                        {link.icon}
                                    </span>
                                    <span>{link.name}</span>
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
