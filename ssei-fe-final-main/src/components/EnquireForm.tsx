"use client";
import { useState } from "react";
import { submitEnquiry, type EnquiryData } from "api/enquiry";
import { countriesWithStates } from "data/countries-states";

interface EnquireFormProps {
  title?: string;
  className?: string;
  source?: string;
}

export default function EnquireForm({ 
  title = "Enquire Now!", 
  className = "",
  source = "website"
}: EnquireFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    countryCode: "+91",
    city: "",
    question: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const enquiryData: EnquiryData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        countryCode: formData.countryCode,
        city: formData.city,
        question: formData.question,
        source
      };

      await submitEnquiry(enquiryData);
      setSubmitStatus('success');
      setFormData({
        name: "",
        email: "",
        phone: "",
        countryCode: "+91",
        city: "",
        question: ""
      });
    } catch (error) {
      console.error('Error submitting enquiry:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`bg-primary text-white p-6 md:p-8 rounded-lg ${className}`}>
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6">{title}</h2>
      
      {submitStatus === 'success' && (
        <div className="mb-4 p-3 bg-green-600 text-white rounded-lg">
          Thank you! Your enquiry has been submitted successfully.
        </div>
      )}
      
      {submitStatus === 'error' && (
        <div className="mb-4 p-3 bg-red-600 text-white rounded-lg">
          Sorry, there was an error submitting your enquiry. Please try again.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2" htmlFor="name">
            Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Enter your full name"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2" htmlFor="email">
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Enter your email address"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2" htmlFor="phone">
            Phone Number
          </label>
          <div className="grid grid-cols-4 gap-2">
            <select
              name="countryCode"
              value={formData.countryCode}
              onChange={handleInputChange}
              className="px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900"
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
              id="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="Enter your phone number"
              className="col-span-3 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900"
              required
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2" htmlFor="city">
            City
          </label>
          <input
            type="text"
            name="city"
            id="city"
            value={formData.city}
            onChange={handleInputChange}
            placeholder="Enter your City"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2" htmlFor="question">
            Question
          </label>
          <textarea
            name="question"
            id="question"
            value={formData.question}
            onChange={handleInputChange}
            placeholder="Write your question or doubt"
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none text-gray-900"
          />
        </div>
        
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
        >
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </div>
  );
}