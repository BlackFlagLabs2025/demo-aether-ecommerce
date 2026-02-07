import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export function Input({
  label,
  error,
  icon,
  className = "",
  ...props
}: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-cyan-400 mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-500">
            {icon}
          </div>
        )}
        <input
          className={`
            w-full px-4 py-2 bg-black/40 border border-cyan-500/30 rounded-lg
            text-white placeholder:text-zinc-500
            focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20
            transition-all duration-200
            ${icon ? "pl-10" : ""}
            ${error ? "border-red-500/50 focus:border-red-400" : ""}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-sm text-red-400">{error}</p>}
    </div>
  );
}
