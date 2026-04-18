import React, {useState} from 'react'; 
import {useForm} from 'react-hook-form';
import {toast} from 'react-toastify';
import Input from '../UI/Input/Input';
import './RegistrationForm.css';

const RegistrationForm=()=>{
  const[submittedData, setSubmittedData] = useState(null);
  const{
    register,
    handleSubmit,
    reset,
    watch,
    formState:{ errors },}=useForm({mode: 'onBlur'});
  const password=watch('password');
  const onSubmit=(data)=>{console.log('Submitted Data:', data);
    setSubmittedData(data);
    toast.success('Регистрация успешно завершена!');
    reset();};
  return(
    <section className="registration">
      <div className="registration__container">
        <h2 className="registration__title">регистрация</h2>
        <form className="registration__form" onSubmit={handleSubmit(onSubmit)}>
          <Input
            label="имя"
            name="name"
            type="text"
            register={register}
            error={errors.name}
            validation={{required: 'имя обязательно для заполнения'}}
          />
          <Input
            label="имейл"
            name="email"
            type="email"
            register={register}
            error={errors.email}
            validation={{ 
              required: 'имейл обязателен',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'неверный формат имейла'
              }
            }}
          />
          <Input
            label="пароль"
            name="password"
            type="password"
            register={register}
            error={errors.password}
            validation={{ 
              required: 'введите пароль',
              minLength: {value: 6, message: 'минимум 6 символов'}
            }}
          />
          <Input
            label="подтверждение пароля"
            name="confirmPassword"
            type="password"
            register={register}
            error={errors.confirmPassword}
            validation={{ 
              required: 'подтвердите пароль',
              validate: (value) => value === password || 'пароли не совпадают'
            }}
          />
          <button type="submit" className="registration__button">
            отправить
          </button>
        </form>
        {submittedData && (
          <div className="registration__result">
            <h3>данные успешно отправлены:</h3>
            <p><strong>имя:</strong> {submittedData.name}</p>
            <p><strong>имейл:</strong> {submittedData.email}</p>
            <p><strong>пароль:</strong> {submittedData.password}</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default RegistrationForm;