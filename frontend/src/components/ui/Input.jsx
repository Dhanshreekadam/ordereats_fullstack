import { motion } from 'framer-motion';

const Input = ({
    label,
    type = "text",
    name,
    placeholder,
    value,
    onChange,
    className = "",
    error,
    icon: Icon,
    ...props
}) => {
    return (
        <div className={`flex flex-col gap-1.5 ${className}`}>
            {label && (
                <label className="text-sm font-medium text-text-main ml-1">
                    {label}
                </label>
            )}
            <div className="relative">
                {Icon && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">
                        <Icon className="w-5 h-5" />
                    </div>
                )}
                <input
                    type={type}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    {...props}
                    className={`w-full rounded-xl border bg-white px-4 py-2.5 text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400
                        ${Icon ? 'pl-10' : ''}
                        ${error
                            ? 'border-red-500 focus:border-red-600 focus:ring-4 focus:ring-red-500/10'
                            : 'border-slate-200 hover:border-slate-300 focus:border-primary focus:ring-4 focus:ring-primary/10'
                        }
                    `}
                />
            </div>
            {error && (
                <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-red-500 ml-1"
                >
                    {error}
                </motion.p>
            )}
        </div>
    );
};

export default Input;
