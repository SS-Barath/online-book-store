import React from "react";

const Button = ({text, onClick, type= "submit", className="", disabled}) => {
    return (
        <button className={`btn ${className}`} type={type} onClick={onClick} disabled={disabled}>{text}</button>
    );
};

export default Button;