import { useState, useRef, useEffect } from 'react';
import { Check, Landmark, CreditCard, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const feeData = {
    day: [
        {
            title: "Early Years",
            subtitle: "Pre-K to Kindergarten",
            tuition: "ZK 8,500",
            period: "per year",
            features: [
                "Comprehensive Curriculum",
                "Daily Nutritious Lunch",
                "Basic Learning Materials",
                "After-school Care (until 5 PM)"
            ]
        },
        {
            title: "Primary School",
            subtitle: "Grades 1 to 6",
            tuition: "ZK 11,200",
            period: "per year",
            features: [
                "Advanced STEM Programs",
                "Daily Nutritious Lunch",
                "Extracurricular Clubs",
                "Device Provision (Chromebooks)"
            ]
        },
        {
            title: "Middle & High School",
            subtitle: "Grades 7 to 12",
            tuition: "ZK 14,500",
            period: "per year",
            features: [
                "College Prep & AP Courses",
                "Varsity Athletics Access",
                "Global Leadership Retreats",
                "1:1 MacBook Pathway"
            ]
        }
    ],
    boarding: [
        {
            title: "Primary Boarding",
            subtitle: "Grades 4 to 6",
            tuition: "ZK 24,500",
            period: "per year",
            features: [
                "Full Academic Tuition",
                "7-Day Residential Care",
                "All Meals & Nutrition",
                "Weekend Excursions"
            ]
        },
        {
            title: "Secondary Boarding",
            subtitle: "Grades 7 to 12",
            tuition: "ZK 28,000",
            period: "per year",
            features: [
                "Full Academic Tuition",
                "Premium En-suite Dorms",
                "University Counseling",
                "Global Leadership Access"
            ]
        }
    ]
};

export default function Fees() {
    const [view, setView] = useState('day'); // 'day' or 'boarding'
    const container = useRef(null);
    const toggleBg = useRef(null);

    const isInitialMount = useRef(true);

    // Initial scroll animation and toggle logic
    const { contextSafe } = useGSAP(() => {
        // Initial entrance animations for header
        gsap.from(".fee-header", {
            scrollTrigger: {
                trigger: ".fee-header",
                start: "top 90%",
                toggleActions: "play none none none"
            },
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });

        // Cards Entrance - Using fromTo for better reliability
        const cardReveal = gsap.fromTo(".fee-card",
            { opacity: 0, y: 40 },
            {
                scrollTrigger: {
                    trigger: ".fee-cards-container",
                    start: "top 85%",
                    toggleActions: "play none none none",
                    // Refresh trigger on load to handle dynamic height
                    onEnter: () => ScrollTrigger.refresh()
                },
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.15,
                ease: "power2.out",
                onComplete: () => {
                    animateNumbers();
                }
            }
        );

        // Safety Fallback: If cards aren't visible after 3 seconds, force them
        const timeout = setTimeout(() => {
            if (gsap.getProperty(".fee-card", "opacity") < 0.1) {
                gsap.to(".fee-card", { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 });
            }
        }, 3000);

        gsap.from(".fee-info", {
            scrollTrigger: {
                trigger: ".fee-info",
                start: "top 95%",
                toggleActions: "play none none none"
            },
            y: 20,
            opacity: 0,
            duration: 1,
            ease: "power2.out"
        });

        // Thorough refresh sequence
        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener('load', refresh);
        const t1 = setTimeout(refresh, 100);
        const t2 = setTimeout(refresh, 1000);
        const t3 = setTimeout(refresh, 3000);

        return () => {
            window.removeEventListener('load', refresh);
            clearTimeout(timeout);
            clearTimeout(t1);
            clearTimeout(t2);
            clearTimeout(t3);
        };
    }, { scope: container });

    const animateNumbers = contextSafe(() => {
        const valueEls = gsap.utils.toArray('.fee-number');
        valueEls.forEach((el, i) => {
            const targetStr = el.getAttribute('data-value');
            const targetNum = targetStr ? parseFloat(targetStr.replace(/[^0-9.-]+/g, "")) : 0;

            if (!isNaN(targetNum) && targetNum > 0) {
                el.innerHTML = "ZK 0";

                gsap.to(el, {
                    innerHTML: targetNum,
                    duration: 1.5,
                    ease: "power3.out",
                    snap: { innerHTML: 1 },
                    delay: i * 0.1,
                    onUpdate: function () {
                        const val = Math.round(this.targets()[0].innerHTML);
                        el.innerHTML = `ZK ${val.toLocaleString()}`;
                    }
                });
            }
        });
    });

    // Toggle animation logic
    useGSAP(() => {
        if (isInitialMount.current) {
            isInitialMount.current = false;
            return;
        }

        // Slide the background pill
        gsap.to(toggleBg.current, {
            x: view === 'boarding' ? '100%' : '0%',
            duration: 0.4,
            ease: "power3.inOut"
        });

        // Fade out/in cards on switch
        gsap.fromTo(".fee-card",
            { opacity: 0, y: 15 },
            {
                opacity: 1,
                y: 0,
                duration: 0.5,
                stagger: 0.1,
                ease: "power2.out",
                overwrite: true,
                onComplete: () => {
                    animateNumbers();
                    ScrollTrigger.refresh();
                }
            }
        );
    }, { dependencies: [view], scope: container });

    return (
        <section ref={container} className="w-full py-16 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">

                {/* Header & Toggle */}
                <div className="fee-header text-center mb-10">
                    <span className="text-xs font-outfit uppercase tracking-widest text-accent font-medium mb-3 block">Investment in Excellence</span>
                    <h2 className="font-cormorant font-bold text-3xl md:text-5xl lg:text-5xl text-heading mb-6">
                        Fees & Admissions
                    </h2>

                    {/* Switcher */}
                    <div className="relative inline-flex p-1 bg-slate-100 rounded-full border border-slate-200 shadow-inner">
                        <div
                            ref={toggleBg}
                            className="absolute left-1 top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-full shadow-sm"
                        ></div>
                        <button
                            onClick={() => setView('day')}
                            className={`relative w-40 py-2 text-sm font-plus-jakarta font-semibold tracking-wide transition-colors z-10 ${view === 'day' ? 'text-primary' : 'text-slate-500 hover:text-primary'}`}
                        >
                            Day Scholar
                        </button>
                        <button
                            onClick={() => setView('boarding')}
                            className={`relative w-40 py-2 text-sm font-plus-jakarta font-semibold tracking-wide transition-colors z-10 ${view === 'boarding' ? 'text-primary' : 'text-slate-500 hover:text-primary'}`}
                        >
                            Boarding
                        </button>
                    </div>
                </div>

                {/* Pricing Cards */}
                <div className="fee-cards-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center max-w-5xl mx-auto mb-10">
                    {feeData[view].map((tier, idx) => (
                        <div
                            key={idx + view} // force re-render/animation on view change
                            className="fee-card relative flex flex-col p-6 rounded-2xl border border-slate-100 transition-all duration-300 hover:border-accent/40 bg-white shadow-sm"
                        >
                            <div className="mb-4">
                                <h3 className="font-cormorant font-bold text-xl text-heading mb-1">{tier.title}</h3>
                                <p className="font-outfit text-xs text-body/70">{tier.subtitle}</p>
                            </div>

                            <div className="mb-6 pb-6 border-b border-slate-100">
                                <div className="flex items-baseline gap-1">
                                    <span className="fee-number font-plus-jakarta font-bold text-3xl text-primary" data-value={tier.tuition}>{tier.tuition}</span>
                                </div>
                                <span className="font-outfit text-xs text-body/60">{tier.period}</span>
                            </div>

                            <ul className="flex-1 space-y-3 mb-6">
                                {tier.features.map((feature, fIdx) => (
                                    <li key={fIdx} className="flex items-start gap-2">
                                        <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                                        <span className="font-plus-jakarta text-xs text-heading">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button onClick={() => document.getElementById('admissions').scrollIntoView({ behavior: 'smooth' })} className="w-full py-2.5 rounded-lg font-outfit text-sm font-medium transition-colors bg-slate-50 text-heading border border-slate-200 hover:bg-primary hover:text-white hover:border-transparent">
                                Select Program
                            </button>
                        </div>
                    ))}
                </div>

                {/* Payment Info Block & CTA */}
                <div className="fee-info max-w-4xl mx-auto bg-slate-50 rounded-2xl p-6 md:p-8 border border-slate-100 flex flex-col md:flex-row items-center gap-6">
                    <div className="flex-1">
                        <h4 className="font-cormorant font-bold text-xl text-heading mb-3">Transparent Payment Process</h4>
                        <p className="font-outfit text-sm text-body text-balance mb-4">
                            We believe in financial clarity. Tuition can be paid annually, termly, or via a 10-month structured plan. Financial aid programs are available for qualifying applicants.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="flex items-center gap-2">
                                <Landmark className="w-4 h-4 text-primary" />
                                <span className="font-plus-jakarta text-xs text-heading font-medium">Bank Transfer</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CreditCard className="w-4 h-4 text-primary" />
                                <span className="font-plus-jakarta text-xs text-heading font-medium">Credit/Debit Card</span>
                            </div>
                        </div>
                    </div>

                    <div className="w-full md:w-auto shrink-0 flex flex-col gap-3">
                        <button
                            onClick={() => document.getElementById('admissions').scrollIntoView({ behavior: 'smooth' })}
                            className="group flex items-center justify-center gap-2 bg-accent text-white px-6 py-3 rounded-full font-plus-jakarta text-sm font-bold tracking-wide hover:shadow-md transition-all"
                        >
                            Start Application
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <a href="#" className="font-outfit text-xs text-center text-primary hover:text-accent transition-colors underline underline-offset-4">
                            Download Fee Structure (PDF)
                        </a>
                    </div>
                </div>

            </div>
        </section>
    );
}
