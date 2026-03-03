import Hero from '../components/Hero';
import ValueHighlights from '../components/ValueHighlights';
import Motto from '../components/Motto';
import LearningStages from '../components/LearningStages';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import NewsEvents from '../components/NewsEvents';
import EnrolmentJourney from '../components/EnrolmentForm/EnrolmentJourney';
import Fees from '../components/Fees';

export default function LandingPage() {
    return (
        <div className="flex flex-col w-full min-h-screen">
            <Hero />
            <ValueHighlights />
            <Motto />
            <LearningStages />
            <WhyChooseUs />
            <Testimonials />
            <Fees />
            <NewsEvents />

            {/* Enrolment Section */}
            <section id="admissions" className="w-full py-32 bg-slate-50 border-t border-slate-200">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className="text-center mb-16">
                        <h2 className="font-cormorant font-bold text-5xl text-heading mb-4 italic">Begin the Journey</h2>
                        <p className="font-outfit text-body/70 text-lg max-w-2xl mx-auto">Complete our secure online enrolment application. Our team will review your submission and contact you regarding the next steps.</p>
                    </div>

                    <EnrolmentJourney />
                </div>
            </section>
        </div>
    );
}
