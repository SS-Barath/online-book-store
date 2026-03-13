import React from "react";

const InputField = ({
    label, id, name, type = "", placeholder, value, autoComplete, onChange, className = "", error, children }) => {
    return (
        <div className="w-100">
            <label htmlFor={id}>{label}</label>

            <div className="input-group">
                <input id={id} name={name} type={type} placeholder={placeholder} value={value} onChange={onChange} autoComplete={autoComplete} className={`form-control ${className}`} />
                {children}
            </div>
            
            {error && <p className="error">{error}</p>}
        </div>
    )
};

export default InputField;