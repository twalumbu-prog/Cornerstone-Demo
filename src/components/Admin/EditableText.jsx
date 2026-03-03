import { useAdmin } from '../../context/AdminContext';

export default function EditableText({
    as: Component = 'p',
    initialValue,
    className = '',
    name
}) {
    const { isAdminMode } = useAdmin();

    if (isAdminMode) {
        return (
            <div className={`relative group ${className}`}>
                <textarea
                    defaultValue={initialValue}
                    className="w-full bg-slate-100/50 hover:bg-white focus:bg-white border focus:border-primary/50 border-transparent rounded-md outline-none p-1 transition-colors resize-none overflow-hidden"
                    onInput={(e) => {
                        e.target.style.height = 'auto';
                        e.target.style.height = e.target.scrollHeight + 'px';
                    }}
                    rows={1}
                />
                <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    Edit
                </span>
            </div>
        );
    }

    return <Component className={className}>{initialValue}</Component>;
}
