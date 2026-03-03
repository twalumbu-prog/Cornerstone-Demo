import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import EditableText from '../components/Admin/EditableText';

gsap.registerPlugin(ScrollTrigger);

export default function Motto() {
    const container = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            // Line animations
            gsap.from(".motto-line", {
                scaleX: 0,
                transformOrigin: "center",
                duration: 1.5,
                ease: "power2.inOut",
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 70%",
                }
            });

            // Text reveal
            gsap.from(".motto-text", {
                y: 30,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 60%",
                }
            });
        }, container);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="relative w-full py-32 bg-background flex flex-col items-center justify-center text-center overflow-hidden">

            {/* Subtle background texture */}
            <div className="absolute inset-0 bg-[#f9fafb] opacity-50 z-0">
                <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="arch-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M0 40V20a20 20 0 0 1 40 0v20H0z" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary/10" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#arch-pattern)" />
                </svg>
            </div>

            <div className="relative z-10 max-w-4xl px-6">
                <div className="motto-line w-[100px] h-[1px] bg-accent mx-auto mb-10"></div>

                <EditableText
                    as="h3"
                    initialValue="Most schools focus on memorization and standardized outcomes."
                    className="motto-text font-plus-jakarta text-body/60 text-lg md:text-xl uppercase tracking-widest font-medium mb-8"
                />

                <div className="motto-text font-cormorant italic text-4xl md:text-6xl text-heading leading-[1.2]">
                    We focus on building <span className="text-primary not-italic font-outfit font-semibold px-2">Confident Leaders</span> through excellence in Academics, Arts, and Athletics.
                </div>

                <div className="motto-line w-[100px] h-[1px] bg-accent mx-auto mt-12"></div>
            </div>

        </section>
    );
}
