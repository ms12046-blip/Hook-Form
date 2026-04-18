import React from 'react';
import RegistrationForm from './components/RegistrationForm/RegistrationForm';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <div className="App">
      <RegistrationForm />
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default App;