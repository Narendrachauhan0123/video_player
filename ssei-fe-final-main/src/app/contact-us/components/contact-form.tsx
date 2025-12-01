"use client";

import { useState } from "react";
import { submitEnquiry, type EnquiryData } from "../../../api/enquiry";
import { countriesWithStates } from "../../../data/countries-states";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  countryCode: string;
  city: string;
  question: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    countryCode: "+91",
    city: "",
    question: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (submitStatus.type === "error") {
      setSubmitStatus({ type: null, message: "" });
    }
  };

  const validateForm = (): string | null => {
    if (!formData.name.trim()) return "Name is required";
    if (!formData.email.trim()) return "Email is required";
    if (!formData.phone.trim()) return "Phone number is required";
    if (!formData.city.trim()) return "City is required";
    // Note: question/message field is optional as per requirements

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return "Please enter a valid email address";
    }

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      setSubmitStatus({ type: "error", message: validationError });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const enquiryData: EnquiryData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        countryCode: formData.countryCode,
        city: formData.city,
        question: formData.question,
        source: "Contact Us Form",
      };

      await submitEnquiry(enquiryData);
      setSubmitStatus({
        type: "success",
        message: "Thank you! Your enquiry has been submitted successfully.",
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        countryCode: "+91",
        city: "",
        question: "",
      });
    } catch (error: any) {
      setSubmitStatus({
        type: "error",
        message: error.message || "Failed to submit your message. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="space-y-8" onSubmit={handleSubmit}>
      {/* Status Messages */}
      {submitStatus.type && (
        <div
          className={`p-4 rounded-md ${
            submitStatus.type === "success"
              ? "bg-green-50 text-green-800 border border-green-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          {submitStatus.message}
        </div>
      )}

      {/* Name Field */}
      <div className="custom-input-gray">
        <label className="block text-sm font-medium mb-1">
          Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="name"
          className="w-full border px-4 py-2 rounded"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={handleInputChange}
          required
        />
      </div>
      
      {/* Email Field */}
      <div className="custom-input-gray">
        <label className="block text-sm font-medium mb-1">
          Email <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          name="email"
          className="w-full border px-4 py-2 rounded"
          placeholder="Enter your email address"
          value={formData.email}
          onChange={handleInputChange}
          required
        />
      </div>

      {/* Phone Number with Country Code */}
      <div className="custom-input-gray">
        <label className="block text-sm font-medium mb-1">
          Phone Number <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-4 gap-2">
          <select
            name="countryCode"
            value={formData.countryCode}
            onChange={handleInputChange}
            className="px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900"
          >
            {countriesWithStates.map((country) => (
              <option key={country.code} value={country.phoneCode}>
                {country.name} ({country.phoneCode})
              </option>
            ))}
          </select>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder="Enter your phone number"
            className="col-span-3 px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900"
            required
          />
        </div>
      </div>

      {/* City Field */}
      <div className="custom-input-gray">
        <label className="block text-sm font-medium mb-1">
          City <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="city"
          className="w-full border px-4 py-2 rounded"
          placeholder="Enter your city"
          value={formData.city}
          onChange={handleInputChange}
          required
        />
      </div>

      {/* Question/Message Field - Optional */}
      <div className="custom-input-gray">
        <label className="block text-sm font-medium mb-1">
          Question
        </label>
        <textarea
          name="question"
          rows={3}
          className="w-full border px-4 py-2 rounded resize-none"
          placeholder="Write your question or doubt"
          value={formData.question}
          onChange={handleInputChange}
        ></textarea>
      </div>

      {/* Submit Button */}
      <div className="flex justify-center">
        <button 
          type="submit" 
          className="primary-btn w-52 m-auto"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>
      </div>
    </form>
  );
}
