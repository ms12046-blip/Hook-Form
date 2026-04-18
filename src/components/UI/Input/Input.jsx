import React from 'react';
import './Input.css';

const Input=({label, type, name, register, validation, error})=>{
  return(
    <div className="form-field">
      <label className="form-field__label">{label}</label>
      <input
        type={type}
        className={`form-field__input ${error ? 'form-field__input--invalid' : ''}`}
        {...register(name, validation)}
      />
      {error && <span className="form-field__error-message">{error.message}</span>}
    </div>
  );
};

export default Input;