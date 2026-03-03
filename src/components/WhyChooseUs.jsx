import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Microscope, Trophy, Palette } from 'lucide-react';
import EditableText from '../components/Admin/EditableText';
import stemLabsImg from '../assets/stem_labs.png';
import athleticsImg from '../assets/athletics.png';
import creativeArtsImg from '../assets/creative_arts.png';

gsap.registerPlugin(ScrollTrigger);

const programs = [
    {
        id: 'stem',
        title: 'State-of-the-Art STEM Labs',
        desc: 'Equipping students with tomorrow’s tools today. Our dedicated robotics, coding, and biology labs foster hands-on discovery and analytical thinking.',
        img: stemLabsImg,
        icon: <Microscope className="w-8 h-8 text-primary" />
    },
    {
        id: 'sports',
        title: 'Exceptional Athletics',
        desc: 'Building character through competition. Our comprehensive sports programs produce regional champions while teaching teamwork and resilience.',
        img: athleticsImg,
        icon: <Trophy className="w-8 h-8 text-primary" />
    },
    {
        id: 'arts',
        title: 'Creative Arts Excellence',
        desc: 'Nurturing expression in every medium. From classical music to digital media, our arts faculty guides students to find their unique creative voice.',
        img: creativeArtsImg,
        icon: <Palette className="w-8 h-8 text-primary" />
    }
];

export default function WhyChooseUs() {
    const container = useRef(null);
    const leftCol = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        let mm = gsap.matchMedia();

        mm.add({
            isDesktop: "(min-width: 1024px)",
            isMobile: "(max-width: 1023px)"
        }, (context) => {
            let { isDesktop } = context.conditions;

            // Desktop logic: Pinned scroll trigger for the whole section
            if (isDesktop) {
                ScrollTrigger.create({
                    trigger: container.current,
                    start: "top 20%",
                    end: "bottom bottom",
                    onUpdate: (self) => {
                        const progress = self.progress;
                        const index = Math.min(
                            Math.floor(progress * programs.length),
                            programs.length - 1
                        );
                        setActiveIndex(index);
                    }
                });
            } else {
                // Mobile logic: Individual triggers for each program section
                programs.forEach((prog, idx) => {
                    ScrollTrigger.create({
                        trigger: `#prog-section-${prog.id}`,
                        start: "top 60%",
                        end: "bottom 40%",
                        onToggle: (self) => {
                            if (self.isActive) setActiveIndex(idx);
                        }
                    });
                });
            }

            // Icons animation (common)
            gsap.utils.toArray('.program-icon').forEach(icon => {
                gsap.to(icon, {
                    y: -10,
                    yoyo: true,
                    repeat: -1,
                    duration: 2,
                    ease: "sine.inOut"
                });
            });

            return () => ScrollTrigger.getAll().forEach(t => t.kill());
        }, container);

        return () => mm.revert();
    }, []);

    return (
        <section ref={container} className="w-full bg-slate-50 relative pb-32">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row gap-16 lg:gap-24 relative">

                {/* Left Col (Pinned via CSS) */}
                <div ref={leftCol} className="w-full lg:w-1/2 h-[35vh] md:h-[40vh] lg:h-[100vh] sticky top-20 lg:top-0 flex flex-col justify-center z-10 transition-all pointer-events-none">

                    <div className="relative w-full aspect-video lg:aspect-[4/3] rounded-[1.5rem] lg:rounded-[2rem] overflow-hidden shadow-2xl">
                        {programs.map((prog, idx) => (
                            <img
                                key={prog.id}
                                src={prog.img}
                                alt={prog.title}
                                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${activeIndex === idx ? 'opacity-100' : 'opacity-0'}`}
                            />
                        ))}

                        {/* Animated Light Sweep Overlay */}
                        <div className="absolute inset-0 z-10 pointer-events-none transform -skew-x-12 translate-x-[-150%] bg-white/20 blur-2xl animate-[sweep_6s_infinite]"></div>
                    </div>

                </div>

                {/* Right Col (Scrollable) */}
                <div className="w-full lg:w-1/2 pt-[2vh] lg:pt-[10vh] pb-[10vh] lg:pb-[30vh]">

                    <h2 className="font-cormorant font-bold text-4xl md:text-5xl text-heading mb-16 lg:mb-20 italic">The Signature Programs</h2>

                    <div className="space-y-32 lg:space-y-40">
                        {programs.map((prog, idx) => (
                            <div
                                key={prog.id}
                                id={`prog-section-${prog.id}`}
                                className={`transition-opacity duration-500 ${activeIndex === idx ? 'opacity-100' : 'opacity-40'}`}
                            >

                                <div className="program-icon w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-8 border border-slate-100">
                                    {prog.icon}
                                </div>

                                <EditableText as="h3" initialValue={prog.title} className="font-plus-jakarta font-bold text-3xl md:text-4xl text-heading mb-6" />
                                <EditableText as="p" initialValue={prog.desc} className="font-outfit text-lg text-body/80 leading-relaxed mb-8" />

                                <div className="flex flex-col sm:flex-row gap-4">
                                    <button className="magnetic-button px-6 py-3 bg-heading text-white rounded-full text-sm font-medium tracking-wide">
                                        Learn More
                                    </button>
                                    <button className="magnetic-button px-6 py-3 bg-white text-heading border border-slate-200 rounded-full text-sm font-medium tracking-wide hover:border-primary/30 hover:bg-slate-50">
                                        Download Prospectus
                                    </button>
                                </div>

                            </div>
                        ))}
                    </div>

                </div>

            </div>

            <style>{`
        @keyframes sweep {
          0% { transform: translateX(-150%) skewX(-12deg); }
          50% { transform: translateX(150%) skewX(-12deg); }
          100% { transform: translateX(150%) skewX(-12deg); }
        }
      `}</style>
        </section>
    );
}
