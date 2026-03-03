import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { pathname } = useLocation();
    const { isAdminMode } = useAdmin();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Academics', href: '#academics' },
        { name: 'Admissions', href: '#admissions' },
        { name: 'Campus Life', href: '#life' },
        { name: 'News & Events', href: '#news' }
    ];

    return (
        <header
            className={`fixed top-0 w-full z-40 transition-colors duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-md border-b border-slate-100 py-4 shadow-sm' : 'bg-transparent py-6'}`}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">

                {/* Logo / Crest */}
                <Link to="/" className="group flex flex-col">
                    <span className={`font-cormorant font-semibold text-2xl tracking-tight transition-colors duration-500 ${scrolled ? 'text-primary' : 'text-white drop-shadow-md'}`}>
                        Cornerstone
                    </span>
                    <span className={`text-[10px] uppercase tracking-[0.2em] font-medium transition-colors duration-500 ${scrolled ? 'text-primary' : 'text-white drop-shadow-md'}`}>
                        Christian Academy
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={`text-sm font-medium tracking-wide transition-colors relative group duration-500 ${scrolled ? 'text-primary hover:text-heading' : 'text-white drop-shadow-md hover:text-slate-200'}`}
                        >
                            {link.name}
                            {/* Animated underline */}
                            <span className={`absolute -bottom-1 left-0 w-0 h-[2px] transition-all duration-300 group-hover:w-full ${scrolled ? 'bg-accent' : 'bg-white'}`}></span>
                        </a>
                    ))}

                    <button className="magnetic-button ml-4 px-6 py-2.5 rounded-full text-sm font-medium bg-primary text-white hover:bg-heading transition-colors shadow-sm">
                        Apply Now
                    </button>
                </nav>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-primary"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Admin Indicator */}
            {isAdminMode && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-accent text-heading text-[10px] font-bold uppercase tracking-widest px-4 pt-1 pb-1.5 rounded-b-lg shadow-sm">
                    Editing Mode Active
                </div>
            )}
        </header>
    );
}
