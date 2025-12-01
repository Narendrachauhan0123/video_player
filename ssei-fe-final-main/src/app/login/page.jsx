"use client";
import React, { useState, useEffect } from "react";
import LoginFrom from "./component/LoginForm";
import HeaderWithMarquee from "@components/nav-marque";
import { getMarque } from "api/home";

const Login = () => {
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
  //   console.log(formData);
  // };

  return (
    <div className="login-intro ">
      <div className="bg-overlay">
        <HeaderWithMarquee marque={marque} />
        <div className="pt-[3rem] pb-[8rem]">
          <LoginFrom />
        </div>
      </div>
    </div>
  );
};

export default Login;
