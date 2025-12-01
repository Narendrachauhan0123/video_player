"use client";
import React, { useState } from "react";
import InputField from "./Input";
// import { login, } from "api/login";
import { useAuthStore } from "utils/auth";
import { getSiteInfo } from "api/exam";
import LoaderButton from "./loader-button";
import { useRouter } from "next/navigation";
import Image from "next/image";
import OTPModal from "./OTPModal";
import api from "api";
import { API_ENDPOINTS } from "api/endpoints";
import Error from "@components/error";
import { countriesWithStates, State } from "../../../data/countries-states";
const passwordRegex = /^(?=.*[0-9])(?=.*[A-Z])(?=.*[^a-zA-Z0-9])(?=.{8,}).*$/;

interface IError {
  username?: string
  phone?: string,
  email?: string
}

const VERIFICATION = ['phone', "email", "username"]

const RegisterForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [error, setError] = useState('');
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [tempFormData, setTempFormData] = useState<FormData | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<string>('');
  const [selectedCountryCode, setSelectedCountryCode] = useState<string>('+91');
  const [, setAvailableStates] = useState<State[]>([]);
  const [fieldError, setFieldError] = useState<IError>({} as IError);

  const { login: storeLogin, setSiteInfo } = useAuthStore();
  const router = useRouter();

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const countryName = e.target.value;
    setSelectedCountry(countryName);
    if (countryName) {
      const selectedCountryData = countriesWithStates.find(
        (country: any) => country.name === countryName
      );
      setAvailableStates(selectedCountryData?.states || []);
      setSelectedCountryCode(selectedCountryData?.phoneCode || '+91');
    } else {
      setAvailableStates([]);
      setSelectedCountryCode('+91');
    }
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const verifiedKey = Object.keys(fieldError) as (keyof IError)[]
    const notValidated = VERIFICATION.filter(x => !verifiedKey.includes(x as keyof IError))
    if (notValidated.length) {
      notValidated.forEach((key) => validate(key, formData.get(key) as string))
      return;
    }

    if (verifiedKey.filter((x) => fieldError[x]).length) return console.log("error ", fieldError)

    const password = formData.get('password') as string
    const cPassword = formData.get('confirmPassword')
    if (cPassword !== password) return setError("Password Does not match");
    if (!passwordRegex.test(password)) return setError(
      "Password must be at least 8 characters, include 1 uppercase, 1 digit, and 1 special character (*, -, #)."
    );
    setError("");
    setTempFormData(formData);
    const email = formData.get('email') as string;
    const username = formData.get('username') as string;
    const phone = formData.get('phone') as string;
    const fullPhoneNumber = selectedCountryCode + phone;
    setUserEmail(email);
    setUserPhone(fullPhoneNumber);
    sendOtp(email, username, fullPhoneNumber)
  };

  async function sendOtp(email: string, username: string, phone: string) {
    try {
      setLoading(true);
      console.log('Sending OTP to phone:', phone);
      await api.post(`${API_ENDPOINTS.api}/auth/send-otp`, {
        email,
        username,
        phone,
        countryCode: selectedCountryCode
      })
      setLoading(false);
      setShowOTPModal(true);
    } catch (e: any) {
      console.log(e);
      setError(e.response.data.error || 'Failed to send OTP');
      setLoading(false);
    }
  }

  const handleOTPVerify = async (emailOtp: string, phoneOtp?: string) => {
    setOtpLoading(true);
    if (!tempFormData) return
    try {
      const payload: any = {
        ...Object.fromEntries(tempFormData.entries()),
        emailOtp,
        phoneOtp,
        phone: selectedCountryCode + tempFormData.get('phone')
      }
      await api.post(`${API_ENDPOINTS.api}/auth/verify-otp`, payload)

      // if (tempFormData) {
      // tempFormData?.append('emailOtp', otp)
      // if (phoneOtp) {
      //   tempFormData?.append('phoneOtp', phoneOtp)
      // }
      // const currentPhone = tempFormData.get('users[0][phone1]') as string;
      // if (!currentPhone.startsWith('+')) {
      //   tempFormData?.set('users[0][phone1]', selectedCountryCode + currentPhone);
      // }
      try {
        const {data} = await api.post(`${API_ENDPOINTS.api}/auth/login`, {
          username:payload.email,
          password:payload.password,
        })
        // const data = await login(payload.username, payload.password)
        setOtpLoading(false);
        // if (data?.error) {
        //   setError(data?.error);
        //   setShowOTPModal(false);
        //   return;
        // }
        setError("");
        storeLogin(data!.token);
        const info = await getSiteInfo(data!.token);
        setSiteInfo(info);
        setShowOTPModal(false);
        router.push("/dashboard");
      } catch (e: any) {
        console.log(e);
        setError(e.message.debuginfo || 'Registration failed');
        setOtpLoading(false);
        setShowOTPModal(false);
      }
      // }
    } catch (e: any) {
      console.log(e);
      setError(e.response?.data?.error ?? e.response.data?.data?.debuginfo ?? 'OTP verification failed');
      setOtpLoading(false);
    }
  };

  const handleOTPClose = () => {
    setShowOTPModal(false);
    setTempFormData(null);
  };


  async function validate(field: string, value: string) {
    if (!value) {
      setFieldError((e) => ({ ...e, [field]: `${field} is required field` }));
      return;
    }

    try {
      const { data } = await api.get(`${API_ENDPOINTS.api}/auth/exist`, {
        params: {
          field, value
        }
      });
      if (data.exist) {
        setFieldError((e) => ({ ...e, [field]: data.message ?? "server error" }));
      } else {
        setFieldError((e) => ({ ...e, [field]: null }));
      }
    } catch (err) {
      console.log(err)
      setFieldError((e) => ({ ...e, [field]: 'Validation failed' }));

    }
  }



  return (
    <div className=" ">
      <div className=" flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-lg p-8 w-full relative max-w-3xl">
          <button className="absolute top-3 right-4 text-xl font-bold">
            <a href="/login">×</a>
          </button>
          <div className="flex justify-center mb-6">
            <Image
              width={100}
              height={100}
              src="/svg/sanjay-logo.svg"
              alt="Sanjay Saraf"
              className="h-24 object-contain"
            />
          </div>
          <Error error={error} />
          {/* {error && (
            <div
              style={{ letterSpacing: "0.5px" }}
              className="mb-4 text-xs  text-color  bg-[#FFC4CC] p-2 pl-2 rounded-md"
            >
              {error}
            </div>
          )} */}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                name="firstname"
                placeholder="First Name"
                required

              />
              <InputField
                name="lastname"
                placeholder="Last Name"
                required
              />
              <InputField
                name="email"
                type="email"
                placeholder="student1@gmail.com"
                error={fieldError['email']}

                onBlur={(e) => validate('email', e.target.value)}
                required
              />
                   <InputField
                name="username"
                placeholder="Username"
                error={fieldError['username']}
                required
                onBlur={(e) => validate('username', e.target.value)}
              />

              <div className="">
                <div className="flex">
                  <select
                    value={selectedCountryCode}
                    onChange={(e) => setSelectedCountryCode(e.target.value)}
                    className="border border-gray-300 rounded-l px-1 py-2 bg-gray-50 text-sm w-16"
                  >
                    {countriesWithStates.map((country: any) => (
                      <option key={country.code} value={country.phoneCode}>
                        {country.phoneCode}
                      </option>
                    ))}
                  </select>
                  <input
                    name="phone"
                    type="tel"
                    placeholder="Phone Number"
                    required
                    onBlur={(e) => validate('phone', e.target.value)}

                    className="border border-gray-300 rounded-r px-4 py-2 w-full focus:outline-none rounded-l-none border-l-0"
                  />
                </div>
                {fieldError['phone'] && <p className="text-red-500 text-sm mt-1">{fieldError['phone']}</p>}
              </div>

              <div className="relative">
                <InputField
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  required
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute inset-y-0 right-2 top-2 px-2 text-gray-600 text-sm"
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
              <InputField
                name="confirmPassword"
                type="password"
                placeholder="Confirm Password"
                required
              />
                 <select
                  name="country"
                  className="border border-gray-300 rounded px-4 py-2 w-full"
                  required
                  value={selectedCountry}
                  onChange={handleCountryChange}
                >
                  <option value="">Select Country</option>
                  {countriesWithStates.map((country: any) => (
                    <option key={country.code} value={country.name}>
                      {country.name}
                    </option>
                  ))}
                </select>
         
              <InputField
                name="city"
                placeholder="City"
                required
              />
              <div>
             
              </div>
              {/* <div>
                <select
                  name="users[0][state]"
                  className="border border-gray-300 rounded px-4 py-2 w-full"
                  required
                  disabled={!selectedCountry}
                >
                  <option value="">Select State</option>
                  {availableStates.map((state) => (
                    <option key={state.code} value={state.name}>
                      {state.name}
                    </option>
                  ))}
                </select>
              </div> */}
            </div>

            <div className="text-center pt-4">
              <LoaderButton text={"Create account"} loading={loading} />
            </div>
          </form>
        </div>
      </div>

      {/* OTP Modal */}
      <OTPModal
        error={error}
        onResend={() => sendOtp(userEmail, tempFormData?.get('username') as string || '', userPhone)}
        isOpen={showOTPModal}
        onClose={handleOTPClose}
        onVerify={handleOTPVerify}
        email={userEmail}
        phone={userPhone}
        loading={otpLoading}
      />
    </div>
  );
};

export default RegisterForm;
