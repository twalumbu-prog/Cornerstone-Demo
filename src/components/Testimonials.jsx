import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import EditableText from '../components/Admin/EditableText';
import sarahImg from '../assets/testimonial_sarah.png';
import davidImg from '../assets/testimonial_david.png';

const testimonials = [
    {
        id: 1,
        quote: "Cornerstone didn't just prepare me for university; it taught me how to lead with integrity. The STEM program gave me the exact foundation I needed for medical school.",
        author: "Sarah J.",
        role: "Class of 2021 • Pre-Med Student",
        img: sarahImg
    },
    {
        id: 2,
        quote: "The arts faculty here saw potential in me that I didn't see in myself. Because of their continuous mentorship, I'm now pursuing a dual degree in Design and Business.",
        author: "David M.",
        role: "Class of 2023 • Design Major",
        img: davidImg
    }
];

export default function Testimonials() {
    const [active, setActive] = useState(0);
    const container = useRef(null);
    const quoteRef = useRef(null);

    const nextSlide = () => {
        setActive((prev) => (prev + 1) % testimonials.length);
    };

    const prevSlide = () => {
        setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    useEffect(() => {
        // Fade animation on slide change
        gsap.fromTo(quoteRef.current,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
        );
    }, [active]);

    return (
        <section ref={container} className="w-full bg-primary text-white py-32 overflow-hidden relative">

            {/* Decorative large quote */}
            <Quote className="absolute -top-10 -left-10 w-64 h-64 text-white/[0.03] transform rotate-12 pointer-events-none" />

            <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center relative z-10">

                <div ref={quoteRef} className="min-h-[250px] flex flex-col justify-center items-center">
                    <EditableText
                        as="p"
                        initialValue={testimonials[active].quote}
                        className="font-cormorant italic text-3xl md:text-4xl lg:text-5xl leading-tight mb-12"
                    />

                    <div className="flex items-center gap-4">
                        <img
                            src={testimonials[active].img}
                            alt={testimonials[active].author}
                            className="w-14 h-14 rounded-full object-cover border-2 border-accent/50"
                        />
                        <div className="text-left">
                            <p className="font-plus-jakarta font-bold text-lg">{testimonials[active].author}</p>
                            <p className="font-ibm-plex text-xs text-white/60 uppercase tracking-widest">{testimonials[active].role}</p>
                        </div>
                    </div>
                </div>

                {/* Controls */}
                <div className="flex justify-center items-center gap-6 mt-16">
                    <button
                        onClick={prevSlide}
                        className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-primary transition-colors hover:scale-105 active:scale-95 duration-300"
                    >
                        <ChevronLeft size={20} />
                    </button>

                    <div className="flex gap-2">
                        {testimonials.map((_, idx) => (
                            <span
                                key={idx}
                                className={`w-2 h-2 rounded-full transition-all duration-300 ${active === idx ? 'w-8 bg-accent' : 'bg-white/30'}`}
                            ></span>
                        ))}
                    </div>

                    <button
                        onClick={nextSlide}
                        className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-primary transition-colors hover:scale-105 active:scale-95 duration-300"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>

            </div>
        </section>
    );
}
