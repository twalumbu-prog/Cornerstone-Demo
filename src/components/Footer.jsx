import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import EditableText from './Admin/EditableText';

export default function Footer() {
    return (
        <footer className="bg-heading rounded-t-[4rem] text-white pt-24 pb-8 px-6 lg:px-12 mt-12">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                {/* Brand Col */}
                <div className="space-y-6 lg:col-span-1">
                    <Link to="/" className="flex flex-col">
                        <span className="font-cormorant font-semibold text-3xl tracking-tight text-white mb-1">
                            Cornerstone
                        </span>
                        <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-accent">
                            Christian Academy
                        </span>
                    </Link>
                    <EditableText
                        initialValue="Shaping confident, well-rounded leaders through excellence in academics, arts, and athletics."
                        className="text-white/70 text-sm leading-relaxed max-w-sm font-outfit font-light"
                    />
                    <div className="flex items-center gap-4 pt-4">
                        <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-accent hover:text-heading transition-all">
                            <Facebook size={18} />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-accent hover:text-heading transition-all">
                            <Twitter size={18} />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-accent hover:text-heading transition-all">
                            <Instagram size={18} />
                        </a>
                    </div>
                </div>

                {/* Links Col 1 */}
                <div className="space-y-6">
                    <h4 className="font-plus-jakarta font-semibold tracking-wide text-white">Academics</h4>
                    <ul className="space-y-4 text-sm text-white/60 font-light">
                        <li><a href="#" className="hover:text-accent transition-colors">Early Years</a></li>
                        <li><a href="#" className="hover:text-accent transition-colors">Lower Primary</a></li>
                        <li><a href="#" className="hover:text-accent transition-colors">Upper Primary</a></li>
                        <li><a href="#" className="hover:text-accent transition-colors">Secondary</a></li>
                        <li><a href="#" className="hover:text-accent transition-colors">STEM Programs</a></li>
                    </ul>
                </div>

                {/* Links Col 2 */}
                <div className="space-y-6">
                    <h4 className="font-plus-jakarta font-semibold tracking-wide text-white">Admissions</h4>
                    <ul className="space-y-4 text-sm text-white/60 font-light">
                        <li><a href="#" className="hover:text-accent transition-colors">How to Apply</a></li>
                        <li><a href="#" className="hover:text-accent transition-colors">Fees Structure</a></li>
                        <li><a href="#" className="hover:text-accent transition-colors">Book a Tour</a></li>
                        <li><a href="#" className="hover:text-accent transition-colors">Scholarships</a></li>
                    </ul>
                </div>

                {/* Contact Col */}
                <div className="space-y-6">
                    <h4 className="font-plus-jakarta font-semibold tracking-wide text-white">Contact Us</h4>
                    <ul className="space-y-4 text-sm text-white/60 font-light">
                        <li className="flex items-start gap-3">
                            <MapPin size={18} className="text-accent shrink-0 mt-0.5" />
                            <EditableText initialValue="123 Academic Way, Elite District, ZA" />
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone size={18} className="text-accent shrink-0" />
                            <EditableText initialValue="+260 211 555 1234" />
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail size={18} className="text-accent shrink-0" />
                            <EditableText initialValue="admissions@cornerstone.edu" />
                        </li>
                    </ul>
                </div>

            </div>

            <div className="max-w-7xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40 font-ibm-plex">
                <p>&copy; {new Date().getFullYear()} Cornerstone Christian Academy. All rights reserved.</p>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <span>System Operational • Powered by MasterFees</span>
                </div>
            </div>
        </footer>
    );
}
