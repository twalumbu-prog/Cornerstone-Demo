import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const metrics = [
    { value: '100', suffix: '%', label: 'Academic Pass Rate' },
    { value: '1', suffix: ':30', label: 'Teacher-to-Student Ratio' },
    { value: '15', suffix: '+', label: 'Co-curricular Programs' },
    { value: '5', suffix: '★', label: 'Sports & Arts Excellence' }
];

export default function ValueHighlights() {
    const container = useRef(null);
    const hasAnimated = useRef(false);

    useEffect(() => {
        let ctx = gsap.context(() => {
            ScrollTrigger.create({
                trigger: container.current,
                start: "top 80%",
                onEnter: () => {
                    if (!hasAnimated.current) {
                        hasAnimated.current = true;

                        // Fade up the columns
                        gsap.from(".metric-col", {
                            y: 40,
                            opacity: 0,
                            duration: 0.8,
                            stagger: 0.1,
                            ease: "power2.out"
                        });

                        // Animate numbers
                        const valueEls = gsap.utils.toArray('.metric-value');
                        valueEls.forEach((el, i) => {
                            const targetStr = metrics[i].value;
                            const targetNum = parseFloat(targetStr);
                            const isNumber = !isNaN(targetNum);

                            if (isNumber) {
                                // Initialize to 0 visually before animation starts
                                el.innerText = "0";

                                gsap.to(el, {
                                    innerHTML: targetNum,
                                    duration: 2,
                                    ease: "power3.out",
                                    snap: { innerHTML: 1 },
                                    delay: i * 0.1,
                                    onUpdate: function () {
                                        // add commas if needed, though these numbers are small
                                        el.innerHTML = Math.round(this.targets()[0].innerHTML);
                                    }
                                });
                            }
                        });
                    }
                }
            });
        }, container);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="w-full bg-secondary/30 py-20 border-y border-primary/10">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 divide-x divide-primary/10">

                    {metrics.map((metric, idx) => (
                        <div key={idx} className={`metric-col flex flex-col items-center text-center group ${idx !== 0 ? 'pl-8' : ''}`}>
                            <div className="flex items-baseline mb-2 transition-transform duration-500 group-hover:-translate-y-1">
                                <span className="metric-value font-plus-jakarta font-bold text-5xl md:text-6xl text-primary group-hover:text-accent transition-colors duration-500">
                                    {metric.value}
                                </span>
                                <span className="font-plus-jakarta font-bold text-3xl md:text-4xl text-primary/60 ml-1">
                                    {metric.suffix}
                                </span>
                            </div>
                            <p className="font-outfit text-sm md:text-base text-body/80 font-medium uppercase tracking-widest text-balance">
                                {metric.label}
                            </p>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}
