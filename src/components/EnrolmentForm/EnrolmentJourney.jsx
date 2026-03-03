import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Check, ChevronLeft, ChevronRight, FileDown, Send } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// Validation Schemas
const learnerSchema = z.object({
    firstName: z.string().min(2, "Required"),
    lastName: z.string().min(2, "Required"),
    dob: z.string().min(1, "Required"),
    grade: z.string().min(1, "Required")
});

const parentSchema = z.object({
    parentName: z.string().min(2, "Required"),
    email: z.string().email("Invalid email"),
    phone: z.string().min(10, "Required")
});

const discoverySchema = z.object({
    interests: z.string().min(10, "Tell us a bit more"),
    howDidYouHear: z.string()
});

const steps = [
    { id: 'learner', title: 'The Learner', schema: learnerSchema },
    { id: 'parent', title: 'The Parent', schema: parentSchema },
    { id: 'discovery', title: 'The Discovery', schema: discoverySchema },
    { id: 'declaration', title: 'The Declaration', schema: z.object({}) } // No validation for final confirmation step yet
];

export default function EnrolmentJourney() {
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const { register, handleSubmit, formState: { errors }, trigger } = useForm({
        resolver: zodResolver(steps[currentStep].schema),
        mode: 'onTouched'
    });

    const generatePDF = async () => {
        const element = document.getElementById('enrolment-summary');
        if (!element) return;

        // Temporarily show the hidden summary div for canvas capture
        element.style.display = 'block';

        const canvas = await html2canvas(element, { scale: 2 });
        const imgData = canvas.toDataURL('image/png');

        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'px',
            format: 'a4'
        });

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`Cornerstone_Enrolment_${formData.firstName}_${formData.lastName}.pdf`);

        // Hide it back
        element.style.display = 'none';
    };

    const handleNext = async (data) => {
        const isStepValid = await trigger();
        if (isStepValid) {
            setFormData(prev => ({ ...prev, ...data }));
            if (currentStep < steps.length - 1) {
                setCurrentStep(prev => prev + 1);
            } else {
                submitApplication({ ...formData, ...data });
            }
        }
    };

    const submitApplication = async (finalData) => {
        setIsSubmitting(true);

        // Mock API / Email delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        console.log("Application Submitted to Admin Portal:", finalData);
        // In a real app, send to Supabase and trigger EmailJS here

        setIsSubmitting(false);
        setIsSuccess(true);
        generatePDF();
    };

    if (isSuccess) {
        return (
            <div className="w-full max-w-2xl mx-auto bg-white rounded-[2rem] shadow-xl p-12 text-center border border-accent/20">
                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-green-500" />
                </div>
                <h2 className="font-cormorant font-bold text-4xl text-heading mb-4">Application Received</h2>
                <p className="font-outfit text-body/70 text-lg mb-8">
                    Thank you, {formData.parentName}. An email confirmation and your enrolment PDF have been generated. Our admissions team will be in touch shortly.
                </p>
                <div className="flex justify-center gap-4">
                    <button onClick={() => window.location.reload()} className="px-6 py-3 bg-slate-100 text-heading font-medium rounded-full hover:bg-slate-200 transition-colors">
                        Return Home
                    </button>
                    <button onClick={generatePDF} className="px-6 py-3 bg-primary text-white font-medium rounded-full hover:bg-heading transition-colors flex items-center gap-2">
                        <FileDown size={18} /> Download PDF Again
                    </button>
                </div>

                {/* Hidden Summary for PDF Generation */}
                <div id="enrolment-summary" style={{ display: 'none', padding: '40px', background: 'white', color: 'black' }}>
                    <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px', borderBottom: '2px solid #1565C0', paddingBottom: '10px' }}>
                        Cornerstone Christian Academy - Enrolment Record
                    </h1>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <div>
                            <h3>Learner Details</h3>
                            <p>Name: {formData.firstName} {formData.lastName}</p>
                            <p>DOB: {formData.dob}</p>
                            <p>Grade: {formData.grade}</p>
                        </div>
                        <div>
                            <h3>Parent Details</h3>
                            <p>Name: {formData.parentName}</p>
                            <p>Email: {formData.email}</p>
                            <p>Phone: {formData.phone}</p>
                        </div>
                        <div style={{ gridColumn: 'span 2' }}>
                            <h3>Discovery</h3>
                            <p>Interests: {formData.interests}</p>
                            <p>Referral: {formData.howDidYouHear}</p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-2xl mx-auto bg-white rounded-[2rem] shadow-xl overflow-hidden border border-slate-100">

            {/* Progress Header */}
            <div className="bg-slate-50 px-8 py-6 border-b border-slate-100">
                <div className="flex justify-between items-center mb-2">
                    {steps.map((step, idx) => (
                        <div key={step.id} className={`text-xs font-bold uppercase tracking-widest ${idx <= currentStep ? 'text-primary' : 'text-slate-400'}`}>
                            {step.title}
                        </div>
                    ))}
                </div>
                <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-primary transition-all duration-500 ease-out"
                        style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                    ></div>
                </div>
            </div>

            {/* Form Content */}
            <div className="p-8 md:p-12">
                <form onSubmit={handleSubmit(handleNext)}>

                    {/* Step 1: Learner */}
                    {currentStep === 0 && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-500">
                            <h3 className="font-cormorant font-bold text-3xl text-heading mb-6">Tell us about the learner</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-body/80 mb-1">First Name</label>
                                    <input {...register('firstName')} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
                                    {errors.firstName && <span className="text-red-500 text-xs mt-1">{errors.firstName.message}</span>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-body/80 mb-1">Last Name</label>
                                    <input {...register('lastName')} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
                                    {errors.lastName && <span className="text-red-500 text-xs mt-1">{errors.lastName.message}</span>}
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-body/80 mb-1">Date of Birth</label>
                                    <input type="date" {...register('dob')} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
                                    {errors.dob && <span className="text-red-500 text-xs mt-1">{errors.dob.message}</span>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-body/80 mb-1">Applying for Grade</label>
                                    <select {...register('grade')} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all">
                                        <option value="">Select Grade...</option>
                                        <option value="Early Years">Early Years</option>
                                        <option value="Primary">Primary</option>
                                        <option value="Secondary">Secondary</option>
                                    </select>
                                    {errors.grade && <span className="text-red-500 text-xs mt-1">{errors.grade.message}</span>}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Parent */}
                    {currentStep === 1 && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-500">
                            <h3 className="font-cormorant font-bold text-3xl text-heading mb-6">Parent / Guardian Details</h3>
                            <div>
                                <label className="block text-sm font-medium text-body/80 mb-1">Full Name</label>
                                <input {...register('parentName')} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
                                {errors.parentName && <span className="text-red-500 text-xs mt-1">{errors.parentName.message}</span>}
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-body/80 mb-1">Email Address</label>
                                    <input type="email" {...register('email')} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
                                    {errors.email && <span className="text-red-500 text-xs mt-1">{errors.email.message}</span>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-body/80 mb-1">Phone Number</label>
                                    <input type="tel" {...register('phone')} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
                                    {errors.phone && <span className="text-red-500 text-xs mt-1">{errors.phone.message}</span>}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Discovery */}
                    {currentStep === 2 && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-500">
                            <h3 className="font-cormorant font-bold text-3xl text-heading mb-6">Tell us more</h3>
                            <div>
                                <label className="block text-sm font-medium text-body/80 mb-1">What are the learner's primary interests?</label>
                                <textarea {...register('interests')} rows={3} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"></textarea>
                                {errors.interests && <span className="text-red-500 text-xs mt-1">{errors.interests.message}</span>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-body/80 mb-1">How did you hear about Cornerstone?</label>
                                <select {...register('howDidYouHear')} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all">
                                    <option value="">Select...</option>
                                    <option value="Word of Mouth">Word of Mouth</option>
                                    <option value="Social Media">Social Media</option>
                                    <option value="Search Engine">Search Engine</option>
                                    <option value="Advertisement">Local Advertisement</option>
                                </select>
                            </div>
                        </div>
                    )}

                    {/* Step 4: Declaration */}
                    {currentStep === 3 && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-500">
                            <h3 className="font-cormorant font-bold text-3xl text-heading mb-6">Final Declaration</h3>
                            <div className="p-6 border border-accent/30 bg-accent/5 rounded-xl space-y-4 text-sm text-body/80 leading-relaxed">
                                <p>By submitting this application, I confirm that the information provided is accurate and true to the best of my knowledge.</p>
                                <p>I understand that this application does not guarantee enrolment and is subject to spatial availability and entrance assessments where applicable.</p>
                                <label className="flex items-start gap-3 mt-4 pt-4 border-t border-accent/20 cursor-pointer">
                                    <input type="checkbox" required className="mt-1 flex-shrink-0" />
                                    <span className="font-medium text-heading">I agree to the terms and conditions and the storage of this application data.</span>
                                </label>
                            </div>
                        </div>
                    )}

                    {/* Footer Controls */}
                    <div className="mt-12 flex justify-between items-center pt-6 border-t border-slate-100">
                        {currentStep > 0 ? (
                            <button
                                type="button"
                                onClick={() => setCurrentStep(prev => prev - 1)}
                                className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-heading transition-colors"
                                disabled={isSubmitting}
                            >
                                <ChevronLeft size={16} /> Back
                            </button>
                        ) : <div></div>}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="magnetic-button flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-full font-medium tracking-wide hover:bg-heading disabled:opacity-70 disabled:pointer-events-none"
                        >
                            {isSubmitting ? 'Processing...' : currentStep === steps.length - 1 ? 'Submit Application' : 'Continue'}
                            {!isSubmitting && currentStep !== steps.length - 1 && <ChevronRight size={16} />}
                            {currentStep === steps.length - 1 && !isSubmitting && <Send size={16} />}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}
