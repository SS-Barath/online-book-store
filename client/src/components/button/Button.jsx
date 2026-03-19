import React from "react";

const Button = ({text, onClick, onMouseDown, type= "submit", className="", disabled}) => {
    return (
        <button className={`btn ${className}`} type={type} onClick={onClick} onMouseDown={onMouseDown} disabled={disabled}>{text}</button>
    );
};

export default Button;