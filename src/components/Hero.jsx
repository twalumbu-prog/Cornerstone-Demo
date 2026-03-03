import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import newHeroImage from '../assets/New_Hero_Image_3.png';
import EditableText from '../components/Admin/EditableText';

export default function Hero() {
    const container = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            // Staggered fade up for text elements
            gsap.from(".hero-anim", {
                y: 40,
                opacity: 0,
                duration: 1.2,
                stagger: 0.15,
                ease: "power3.out",
                delay: 0.2
            });

            // Subtle scale for background
            gsap.fromTo(".hero-bg",
                { scale: 1.05 },
                { scale: 1, duration: 2, ease: "power2.out" }
            );
        }, container);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="w-full h-[100dvh] bg-white flex flex-col relative">

            {/* Background Image Container (takes up most of the screen) */}
            <div className="flex-1 w-full relative overflow-hidden">
                <img
                    src={newHeroImage}
                    alt="Campus"
                    className="hero-bg absolute inset-0 w-full h-full object-cover object-center opacity-90"
                />
            </div>

            {/* Bottom Content Area (Compact, roughly ~25-30% height) */}
            <div className="w-full bg-white relative z-20 flex flex-col pt-8 pb-8 shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.1)]">
                <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
                    <div className="max-w-3xl">
                        {/* Forced 2 lines via max-w */}
                        <EditableText
                            as="h1"
                            initialValue="The Future Starts Here."
                            className="hero-anim font-plus-jakarta font-bold tracking-tight text-3xl md:text-5xl lg:text-6xl text-primary mb-6 max-w-[9em] leading-[1.1]"
                        />

                        <div className="hero-anim flex flex-col sm:flex-row items-center gap-4">
                            <button className="magnetic-button w-full sm:w-auto px-6 py-3 bg-primary text-white rounded-full font-medium tracking-wide hover:bg-heading shadow-md hover:shadow-lg transition-shadow">
                                Apply Now
                            </button>
                            <button className="magnetic-button w-full sm:w-auto px-6 py-3 bg-slate-50 text-heading border border-primary/20 rounded-full font-medium tracking-wide hover:bg-slate-100 transition-colors">
                                Explore Our School
                            </button>
                        </div>
                    </div>
                </div>
            </div>

        </section>
    );
}
