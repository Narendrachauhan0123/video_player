"use client";

import React, { useState, useEffect } from "react";
// import InputField from './InputField'; // 👈 import the reusable component
// import InputField from "./component/Input"

// import RegisterForm from "./component/Register"
// import LoginFrom from "./component/LoginForm"
import RegisterForm from "../login/component/Register.tsx";

import HeaderWithMarquee from "@components/nav-marque";
import { getMarque } from "api/home";

const Register = () => {
  const [marque, setMarque] = useState([]);

  useEffect(() => {
    const fetchMarque = async () => {
      try {
        const marqueData = await getMarque();
        setMarque(marqueData || []);
      } catch (error) {
        console.error('Error fetching marquee:', error);
        setMarque([]);
      }
    };
    fetchMarque();
  }, []);
  // const [formData, setFormData] = useState({
  //   firstName: '',
  //   lastName: '',
  //   phone: '',
  //   email: '',
  //   password: '',
  //   confirmPassword: '',
  //   username: '',
  //   city: '',
  //   state: '',
  //   country: '',
  // });

  // const [showPassword, setShowPassword] = useState(false);

  // const handleChange = (e) => {
  //   setFormData({ ...formData, [e.target.name]: e.target.value });
  // };

  // const togglePasswordVisibility = () => {
  //   setShowPassword(!showPassword);
  // };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  // };

  return (
    <div className="login-intro ">
      <div className="bg-overlay">
        <HeaderWithMarquee marque={marque} />
        <div className="pt-[3rem] pb-[8rem]">
          <RegisterForm />
        </div>
        {/* <RegisterForm /> */}
      </div>
    </div>
  );
};

export default Register;
