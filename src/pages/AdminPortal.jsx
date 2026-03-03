import { useAdmin } from '../context/AdminContext';

export default function AdminPortal() {
    const { isAdminMode, setIsAdminMode } = useAdmin();

    return (
        <div className="pt-32 pb-24 min-h-screen px-6 lg:px-12 max-w-7xl mx-auto">
            <div className="bg-white rounded-[2rem] shadow-xl border border-accent/10 p-8 md:p-12">

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                    <div>
                        <h1 className="font-cormorant font-bold text-4xl text-heading">Admin Portal</h1>
                        <p className="text-body font-light mt-2">Manage website content, forms, and prospectuses.</p>
                    </div>

                    <div className="flex items-center gap-4 bg-slate-50 p-2 rounded-xl border border-slate-100">
                        <span className="text-sm font-medium text-heading pl-2">Edit Mode</span>
                        <button
                            onClick={() => setIsAdminMode(!isAdminMode)}
                            className={`relative w-14 h-8 rounded-full transition-colors ${isAdminMode ? 'bg-primary' : 'bg-slate-300'}`}
                        >
                            <span className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${isAdminMode ? 'translate-x-6' : 'translate-x-0'}`}></span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="p-6 rounded-2xl bg-secondary/30 border border-primary/10">
                        <h3 className="font-plus-jakarta font-semibold text-heading mb-2">Content Editing</h3>
                        <p className="text-sm text-body/70 mb-4 text-balance">Toggle Edit Mode above, then navigate to the landing page to click and edit text directly.</p>
                        <a href="/" className="text-primary text-sm font-medium hover:underline">Go to website &rarr;</a>
                    </div>

                    <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                        <h3 className="font-plus-jakarta font-semibold text-heading mb-2">Enrolments</h3>
                        <p className="text-sm text-body/70 mb-4">View incoming student applications and PDF records.</p>
                        <span className="text-xs bg-slate-200 text-slate-600 px-2 py-1 rounded">Coming Soon</span>
                    </div>

                    <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                        <h3 className="font-plus-jakarta font-semibold text-heading mb-2">Brochure Upload</h3>
                        <p className="text-sm text-body/70 mb-4">Manage the downloadable prospectus PDF.</p>
                        <span className="text-xs bg-slate-200 text-slate-600 px-2 py-1 rounded">Coming Soon</span>
                    </div>
                </div>

            </div>
        </div>
    );
}
