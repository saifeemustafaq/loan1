import React from "react";

interface BadgeProps {
  variant?: "default" | "info" | "success" | "warning" | "error";
  children: React.ReactNode;
  className?: string;
}

export function Badge({ variant = "default", children, className = "" }: BadgeProps) {
  const variantClasses = {
    default: "badge",
    info: "badge badge-info",
    success: "badge badge-success",
    warning: "badge badge-warning",
    error: "badge badge-error",
  };

  return <span className={`${variantClasses[variant]} ${className}`}>{children}</span>;
}

interface NoticeProps {
  variant?: "info" | "success" | "warning" | "error";
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function Notice({ variant = "info", title, children, className = "" }: NoticeProps) {
  const variantClasses = {
    info: "notice notice-info",
    success: "notice notice-success",
    warning: "notice notice-warning",
    error: "notice notice-error",
  };

  return (
    <div className={`${variantClasses[variant]} ${className}`}>
      {title && <h3 className="mb-1 font-semibold">{title}</h3>}
      <div className="text-sm">{children}</div>
    </div>
  );
}

interface CardProps {
  children: React.ReactNode;
  hover?: boolean;
  className?: string;
  onClick?: () => void;
}

export function Card({ children, hover = false, className = "", onClick }: CardProps) {
  const hoverClass = hover ? "card-hover cursor-pointer" : "";
  const classes = `card ${hoverClass} ${className}`;

  if (onClick) {
    return (
      <button onClick={onClick} className={`${classes} text-left w-full`}>
        {children}
      </button>
    );
  }

  return <div className={classes}>{children}</div>;
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helper?: string;
}

export function Input({ label, error, helper, className = "", ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && <label className="form-label">{label}</label>}
      <input
        className={`form-input ${error ? "form-input-error" : ""} ${className}`}
        {...props}
      />
      {error && <div className="form-error">{error}</div>}
      {helper && !error && <div className="form-helper">{helper}</div>}
    </div>
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helper?: string;
  options: { value: string; label: string }[];
}

export function Select({ label, error, helper, options, className = "", ...props }: SelectProps) {
  return (
    <div className="w-full">
      {label && <label className="form-label">{label}</label>}
      <select
        className={`form-select ${error ? "form-input-error" : ""} ${className}`}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <div className="form-error">{error}</div>}
      {helper && !error && <div className="form-helper">{helper}</div>}
    </div>
  );
}

