import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import EditableText from '../components/Admin/EditableText';
import scienceFairImg from '../assets/science_fair.png';
import varsitySoccerImg from '../assets/varsity_soccer.png';
import artsCentreImg from '../assets/arts_centre.png';

gsap.registerPlugin(ScrollTrigger);

const newsPosts = [
    {
        id: 1,
        category: 'Academics',
        title: 'Cornerstone Students Sweep National Science Fair Awards',
        date: 'Oct 15, 2026',
        img: scienceFairImg,
        featured: true
    },
    {
        id: 2,
        category: 'Athletics',
        title: 'Varsity Soccer Team Advances to Regional Finals',
        date: 'Oct 12, 2026',
        img: varsitySoccerImg,
        featured: false
    },
    {
        id: 3,
        category: 'Community',
        title: 'Updates on the New Performing Arts Centre Construction',
        date: 'Oct 08, 2026',
        img: artsCentreImg,
        featured: false
    }
];

export default function NewsEvents() {
    const container = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".news-card", {
                y: 60,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 70%"
                }
            });
        }, container);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="w-full bg-white py-32 px-6 lg:px-12 border-t border-slate-100">
            <div className="max-w-7xl mx-auto">

                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="max-w-xl">
                        <h2 className="font-cormorant font-bold text-5xl text-heading mb-4">The Living Community</h2>
                        <p className="font-outfit text-body/70 text-lg">Latest news, achievements, and events from our vibrant campus.</p>
                    </div>
                    <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary hover:text-accent transition-colors pb-1 border-b border-primary/20">
                        View All News <ArrowUpRight size={16} />
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">

                    {/* Featured Post */}
                    <div className="news-card lg:col-span-7 group relative h-[500px] lg:h-[600px] rounded-[2rem] overflow-hidden cursor-pointer shadow-xl">
                        <div className="absolute inset-0 bg-heading/40 group-hover:bg-heading/20 transition-colors z-10 duration-700"></div>
                        <img
                            src={newsPosts[0].img}
                            alt={newsPosts[0].title}
                            className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[1.5s] ease-out"
                        />

                        <div className="absolute top-6 right-6 z-20 flex items-center gap-2 bg-white/90 backdrop-blur text-heading text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
                            Recently Added
                        </div>

                        <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 z-20">
                            <span className="inline-block px-3 py-1 bg-primary text-white text-xs font-bold uppercase tracking-widest rounded-md mb-4 shadow-sm">
                                {newsPosts[0].category}
                            </span>
                            <EditableText as="h3" initialValue={newsPosts[0].title} className="font-cormorant font-semibold text-3xl md:text-5xl text-white mb-2 leading-tight" />
                            <p className="font-ibm-plex text-sm text-white/80">{newsPosts[0].date}</p>
                        </div>

                        {/* Title reveal slide up effect */}
                        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/80 to-transparent z-10 translate-y-8 group-hover:translate-y-0 opacity-80 group-hover:opacity-100 transition-all duration-700"></div>
                    </div>

                    {/* Secondary Posts */}
                    <div className="lg:col-span-5 flex flex-col gap-8">
                        {newsPosts.slice(1).map((post) => (
                            <div key={post.id} className="news-card group flex flex-col h-full bg-slate-50 rounded-[2rem] overflow-hidden border border-slate-100 cursor-pointer shadow-sm hover:shadow-md transition-shadow">

                                <div className="w-full h-48 md:h-56 relative overflow-hidden">
                                    <img
                                        src={post.img}
                                        alt={post.title}
                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[1.5s] ease-out"
                                    />
                                    <div className="absolute inset-0 bg-heading/10 group-hover:bg-transparent transition-colors duration-500"></div>
                                </div>

                                <div className="p-8 flex-grow flex flex-col justify-center">
                                    <div className="flex justify-between items-center mb-4">
                                        <span className="text-primary text-xs font-bold uppercase tracking-widest">
                                            {post.category}
                                        </span>
                                        <span className="font-ibm-plex text-xs text-body/40">{post.date}</span>
                                    </div>
                                    <EditableText as="h3" initialValue={post.title} className="font-plus-jakarta font-bold text-xl md:text-2xl text-heading leading-tight group-hover:text-primary transition-colors" />
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}
