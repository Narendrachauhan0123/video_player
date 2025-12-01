/* eslint-disable @next/next/no-img-element */
"use client";

import React, { FC, useState, ChangeEvent, FormEvent } from "react";
import InputField from "./Input";
// import { login } from "api/login";

import { useAuthStore } from "utils/auth";
import { AxiosError } from "axios";
import LoaderButton from "./loader-button";
import { useRouter } from "next/navigation";
import api from "api";
import { API_ENDPOINTS } from "api/endpoints";

// interface TokenResponse {
//   token: string;
//   privatetoken: string | null;
// }

interface LoginFormProps {
  onClose?: () => void;
  redirectTo?: string;
}

const LoginForm: FC<LoginFormProps> = ({ onClose, redirectTo }) => {
  const { login: storeLogin } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
const router = useRouter()
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
       const {data} = await api.post(`${API_ENDPOINTS.api}/auth/login`, {
        username:formData.email,
        password:formData.password,
      })
      setLoading(false);
      storeLogin(data)
      onClose?.();
      // const data = await login(formData.email, formData.password);
      // if (data.error) return setError(data.error);
      // setError("");
      // storeLogin(data.token);
      // const info = await getSiteInfo(data?.token);
      // setSiteInfo(info);
      // 
      // Only redirect if redirectTo is provided and not "stay"
      if (redirectTo && redirectTo !== "stay") {
        router.push(redirectTo);
      } else if (!redirectTo) {
        router.push("/dashboard");
      }
      // If redirectTo is "stay", don't redirect - just close modal
    } catch (err:any) {
      if(err.response.data.errorcode=='invalidlogin'){
        setError("Invalid username or password.");
        setLoading(false);
        return
      }
      if (err instanceof AxiosError) setError(err.response?.data);
    }
  }
  return (
    <div className="flex items-center justify-center">
      <div className="bg-white rounded-lg  w-[600px] p-6 relative">
        <div className="flex justify-center mb-4">
          <img
            src="/svg/sanjay-logo.svg"
            alt="Sanjay Saraf"
            className="h-24 object-contain"
          />
        </div>

        {error && (
          <div
            style={{ letterSpacing: "0.5px" }}
            className="mb-4 text-xs  text-color  bg-[#FFC4CC] p-2 pl-2 rounded-md"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField
            name="email"
            type="text"
            placeholder="Username"
            value={formData.email}
            onChange={handleChange}
            required
            hasError={!!error}
          />
          <div className="relative">
            <InputField
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              hasError={!!error}
            />

            {formData.password.trim() !== "" && (
              <>
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute inset-y-0 right-0 px-3 flex items-center text-color"
                >
                  {showPassword ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-eye"
                      viewBox="0 0 16 16"
                    >
                      <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8M1.173 8a13 13 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5s3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5s-3.879-1.168-5.168-2.457A13 13 0 0 1 1.172 8z" />
                      <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-eye-slash"
                      viewBox="0 0 16 16"
                    >
                      <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7 7 0 0 0-2.79.588l.77.771A6 6 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755q-.247.248-.517.486z" />
                      <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829" />
                      <path d="M3.35 5.47q-.27.24-.518.487A13 13 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7 7 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12z" />
                    </svg>
                  )}
                </button>
              </>
            )}
          </div>
          <LoaderButton text={ "Login"} loading={loading} disabled = {loading || !formData.email.trim() || !formData.password.trim()}/>
          {/* <button
            type="submit"
            disabled={
              loading || !formData.email.trim() || !formData.password.trim()
            }
            className="w-full bg-primary cursor-pointer text-white py-2 rounded  disabled:opacity-50 flex items-center justify-center"
          >
            {loading ? (
              // Heroicon “Refresh” with animate-spin
              <svg
                className="h-5 w-5 animate-spin text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                />
              </svg>
            ) : (
             
            )}
          </button> */}
        </form>

        <div className="text-center mt-4">
          <a
            href="#"
            className="text-xs text-[#0436A4] font-semibold hover:underline"
          >
            Forgot password?
          </a>
        </div>

        <div className="text-center font-semibold mt-2 text-xs">
          Don&apos;t have an account?{" "}
          <a href="/register" className="text-[#0436A4]  hover:underline">
            Create New Account.
          </a>
        </div>

        {/* <div className="flex items-center  my-6">
          <hr className="flex-grow border-gray-300" />
          <span className="mx-2 text-gray-500 text-sm">Or</span>
          <hr className="flex-grow border-gray-300" />
        </div> */}
{/* 
        <button
          type="button"
          className="w-full border border-[#66666680] bg-[#EEEEEE] py-2 rounded flex items-center justify-center hover:bg-gray-100"
        >
          <img src="/google-icon.svg" alt="Google" className="w-5 h-5 mr-2" />
          Continue with Google
        </button> */}
      </div>
    </div>
  );
};

export default LoginForm;
