import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronRight } from 'lucide-react';
import earlyYearsImg from '../assets/early_years.png';
import lowerPrimaryImg from '../assets/lower_primary.png';
import upperPrimaryImg from '../assets/upper_primary.png';
import secondaryImg from '../assets/secondary.png';

gsap.registerPlugin(ScrollTrigger);

const stages = [
    {
        title: 'Early Years',
        desc: 'Building foundational curiosity.',
        img: earlyYearsImg
    },
    {
        title: 'Lower Primary',
        desc: 'Discovering core concepts.',
        img: lowerPrimaryImg
    },
    {
        title: 'Upper Primary',
        desc: 'Developing critical thinking.',
        img: upperPrimaryImg
    },
    {
        title: 'Secondary',
        desc: 'Preparing leaders for tomorrow.',
        img: secondaryImg
    }
];

export default function LearningStages() {
    const container = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            // Connective line animation
            gsap.from(".pathway-line", {
                scaleX: 0,
                transformOrigin: "left",
                duration: 2,
                ease: "power2.inOut",
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 60%"
                }
            });

            // Stagger items
            gsap.from(".stage-item", {
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 60%"
                }
            });

        }, container);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="py-24 bg-white relative">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">

                <div className="mb-16 text-center">
                    <h2 className="font-cormorant font-semibold text-5xl text-heading mb-4">The Academic Pathway</h2>
                    <p className="font-outfit text-body/70 text-lg">A continuum of excellence from early childhood to university readiness.</p>
                </div>

                <div className="relative pt-12">
                    {/* Connective Line */}
                    <div className="hidden md:block absolute top-[18px] left-0 w-full h-[1px] bg-primary/20 pathway-line origin-left z-0"></div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 relative z-10">
                        {stages.map((stage, idx) => (
                            <div key={idx} className="stage-item group relative flex flex-col items-start md:items-center text-left md:text-center">

                                {/* Node */}
                                <div className="w-10 h-10 rounded-full bg-secondary border-2 border-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                                    <div className="w-3 h-3 rounded-full bg-primary relative pointer-events-none">
                                        <span className="absolute inset-0 bg-primary rounded-full animate-ping opacity-20"></span>
                                    </div>
                                </div>

                                {/* Content */}
                                <h3 className="font-plus-jakarta font-bold text-xl text-heading mb-2">{stage.title}</h3>
                                <p className="font-outfit text-sm text-body/70 mb-6">{stage.desc}</p>

                                <button className="flex items-center text-xs font-bold uppercase tracking-widest text-primary hover:text-accent transition-colors gap-1">
                                    Learn More <ChevronRight size={14} />
                                </button>

                                {/* Hover Image Reveal */}
                                <div className="mt-8 md:absolute md:-bottom-[180px] md:left-1/2 md:-translate-x-1/2 w-full md:w-[220px] aspect-[4/3] rounded-2xl overflow-hidden opacity-100 md:opacity-0 md:-translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 shadow-xl pointer-events-none">
                                    <div className="absolute inset-0 bg-heading/20 z-10"></div>
                                    <img src={stage.img} alt={stage.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                </div>
                            </div>
                        ))}
                    </div>

                </div>

            </div>
        </section>
    );
}
