"use client";

import { useState } from "react";
import { submitEnquiry, EnquiryData } from "../../../../api/enquiry";
import { countriesWithStates } from "../../../../data/countries-states";

interface BrochureFormData {
  name: string;
  email: string;
  phone: string;
  countryCode: string;
  city: string;
}

export interface InfoSectionProps {
  about: string;
  courseTitle?: string;
  enquirySource?: string;
  brochureFile?: string | null;
}

const enquiryFields = [
  { name: "Name", type: "text", placeholder: "Enter your full name*" },
  { name: "Email", type: "email", placeholder: "Enter your email address*" },
  {
    name: "Phone Number",
    type: "tel",
    placeholder: "Enter your phone number*",
  },
  { name: "City", type: "text", placeholder: "Enter your City*" },
  {
    name: "Your question",
    type: "textarea",
    placeholder: "Write your question or doubt*",
  },
] as const;

export default function InfoSection({
  about,
  courseTitle = "CA-Foundation",
  enquirySource = "CA-Foundation",
  brochureFile = "ca-foundation-brochure.pdf",
}: InfoSectionProps) {
  const [formData, setFormData] = useState<EnquiryData>({
    name: "",
    email: "",
    phone: "",
    countryCode: "+91",
    city: "",
    question: "",
    source: enquirySource,
  });

  const [showBrochureModal, setShowBrochureModal] = useState(false);
  const [brochureFormData, setBrochureFormData] = useState<BrochureFormData>({
    name: "",
    email: "",
    phone: "",
    countryCode: "+91",
    city: "",
  });
  const [isBrochureSubmitting, setIsBrochureSubmitting] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleInputChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitStatus.type === "error") {
      setSubmitStatus({ type: null, message: "" });
    }
  };

  const handleCountryCodeChange = (value: string) => {
    setFormData((prev) => ({ ...prev, countryCode: value }));
  };

  const handleBrochureInputChange = (name: string, value: string) => {
    setBrochureFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBrochureCountryCodeChange = (value: string) => {
    setBrochureFormData((prev) => ({ ...prev, countryCode: value }));
  };

  const validateBrochureForm = (): string | null => {
    if (!brochureFormData.name.trim()) return "Name is required";
    if (!brochureFormData.email.trim()) return "Email is required";
    if (!brochureFormData.phone.trim()) return "Phone number is required";
    if (!brochureFormData.city.trim()) return "City is required";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(brochureFormData.email))
      return "Please enter a valid email address";

    const phoneRegex = /^\d{10,}$/;
    if (!phoneRegex.test(brochureFormData.phone.replace(/\s/g, ""))) {
      return "Please enter a valid phone number";
    }

    return null;
  };

  const downloadPDF = () => {
    if (!brochureFile) return;

    const pdfUrl = `/brochures/${brochureFile}`;
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = `${courseTitle.replace(/\s+/g, "-")}-Brochure.pdf`;
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleBrochureSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!brochureFile) {
      setShowBrochureModal(false);
      return;
    }

    const validationError = validateBrochureForm();
    if (validationError) {
      alert(validationError);
      return;
    }

    setIsBrochureSubmitting(true);

    try {
      await submitEnquiry({
        ...brochureFormData,
        question: "Brochure download request",
        source: `${enquirySource}-Brochure`,
      });

      downloadPDF();

      setBrochureFormData({
        name: "",
        email: "",
        phone: "",
        countryCode: "+91",
        city: "",
      });
      setShowBrochureModal(false);

      alert("Brochure download started! Check your downloads folder.");
    } catch (error: any) {
      alert(error.message || "Failed to submit request. Please try again.");
    } finally {
      setIsBrochureSubmitting(false);
    }
  };

  const validateForm = (): string | null => {
    if (!formData.name.trim()) return "Name is required";
    if (!formData.email.trim()) return "Email is required";
    if (!formData.phone.trim()) return "Phone number is required";
    if (!formData.city.trim()) return "City is required";
    if (!formData.question.trim()) return "Question is required";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email))
      return "Please enter a valid email address";

    const phoneRegex = /^\d{10,}$/;
    if (!phoneRegex.test(formData.phone.replace(/\s/g, ""))) {
      return "Please enter a valid phone number";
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
      await submitEnquiry(formData);
      setSubmitStatus({
        type: "success",
        message:
          "Thank you! Your enquiry has been submitted successfully. We'll get back to you soon.",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        countryCode: "+91",
        city: "",
        question: "",
        source: enquirySource,
      });
    } catch (error: any) {
      setSubmitStatus({
        type: "error",
        message: error.message || "Failed to submit enquiry. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="max-w-6xl mt-4 container mx-auto px-4 md:px-6 py-6 md:py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start">
        <div className="text-center md:text-left">
          <h1 className="text-2xl md:text-3xl lg:text-5xl font-bold mb-4 md:mb-6">
            {courseTitle}
          </h1>
          <div
            className="text-black text-sm md:text-base leading-relaxed mb-4 md:mb-6"
            dangerouslySetInnerHTML={{ __html: about }}
          />

          {brochureFile && (
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center md:justify-start">
              <button
                onClick={() => setShowBrochureModal(true)}
                className="bg-primary text-white px-6 md:px-8 py-3 md:py-4 rounded-full cursor-pointer text-sm md:text-base font-semibold hover:bg-blue-700 transition-colors w-full sm:w-auto"
              >
                Download Brochure
              </button>

              <button
                onClick={() => {
                  const section = document.getElementById("featured-courses");
                  if (section) {
                    section.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="border-2 border-[#09256B] text-[#09256B] bg-white px-6 md:px-8 py-3 md:py-4 rounded-full cursor-pointer text-md md:text-md font-semibold hover:bg-blue-50 transition-colors w-full sm:w-auto"
              >
                Enroll Now
              </button>
            </div>
          )}

        </div>

        <div className="bg-primary text-white p-4 md:p-6 rounded-lg w-full max-w-md mx-auto md:mx-0">
          <h2 className="text-xl md:text-xl lg:text-3xl font-semibold mb-3 md:mb-4">
            Enquire Now!
          </h2>

          {submitStatus.type && (
            <div
              className={`mb-3 p-2 rounded-md text-sm ${submitStatus.type === "success"
                  ? "bg-green-400 text-white"
                  : "bg-red-400 text-white"
                }`}
            >
              {submitStatus.message}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-3 md:space-y-4 text-left"
          >
            {enquiryFields.map((input, index) => (
              <div key={index}>
                {input.name === "Phone Number" ? (
                  <div>
                    <label
                      className="text-xs md:text-sm font-light text-white mb-2 block"
                      htmlFor={input.name}
                    >
                      Country code &amp; Phone Number
                    </label>
                    <div className="flex gap-2 items-stretch">
                      <div className="w-32 md:w-40 flex-shrink-0">
                        <select
                          className="w-full h-full text-xs md:text-sm p-2 md:p-3 rounded-md text-gray-800 bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          value={formData.countryCode}
                          onChange={(e) =>
                            handleCountryCodeChange(e.target.value)
                          }
                        >
                          {countriesWithStates.map((country) => (
                            <option key={country.code} value={country.phoneCode}>
                              {country.phoneCode} {country.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex-1">
                        <input
                          className="w-full text-sm md:text-base p-2 md:p-3 rounded-md text-gray-800 bg-white border border-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          type={input.type}
                          name={input.name}
                          id={input.name}
                          placeholder={input.placeholder}
                          value={formData.phone}
                          onChange={(e) =>
                            handleInputChange("phone", e.target.value)
                          }
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <InquiryInput
                    label={input.name}
                    input={{
                      type: input.type,
                      name: input.name,
                      placeholder: input.placeholder,
                    }}
                    value={
                      input.name === "Name"
                        ? formData.name
                        : input.name === "Email"
                          ? formData.email
                          : input.name === "City"
                            ? formData.city
                            : formData.question
                    }
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                  />
                )}
              </div>
            ))}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`mt-4 md:mt-6 transition w-full py-3 md:py-4 rounded-md font-semibold text-sm md:text-base ${isSubmitting
                  ? "bg-gray-500 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-500"
                }`}
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </button>
          </form>
        </div>
      </div>

      {showBrochureModal && brochureFile && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-4 md:p-6 w-full max-w-md relative shadow-2xl border border-gray-300 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowBrochureModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>

            <h2 className="text-lg md:text-xl font-bold mb-4 text-center text-gray-800">
              Download Brochure
            </h2>

            <form onSubmit={handleBrochureSubmit} className="space-y-4">
              <div>
                <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">
                  Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={brochureFormData.name}
                  onChange={(e) =>
                    handleBrochureInputChange("name", e.target.value)
                  }
                  className="w-full p-3 border border-gray-300 rounded-md text-gray-800 text-sm md:text-base"
                  disabled={isBrochureSubmitting}
                  required
                />
              </div>

              <div>
                <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">
                  Email <span className="text-red-600">*</span>
                </label>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={brochureFormData.email}
                  onChange={(e) =>
                    handleBrochureInputChange("email", e.target.value)
                  }
                  className="w-full p-3 border border-gray-300 rounded-md text-gray-800 text-sm md:text-base"
                  disabled={isBrochureSubmitting}
                  required
                />
              </div>

              <div>
                <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">
                  Country code &amp; Phone Number <span className="text-red-600">*</span>
                </label>
                <div className="flex gap-2">
                  <select
                    value={brochureFormData.countryCode}
                    onChange={(e) =>
                      handleBrochureCountryCodeChange(e.target.value)
                    }
                    className="w-28 md:w-26 p-3 border border-gray-300 rounded-md text-gray-800 text-xs md:text-sm min-w-0"
                    disabled={isBrochureSubmitting}
                  >
                    {countriesWithStates.map((country) => (
                      <option key={country.code} value={country.phoneCode}>
                        {country.phoneCode} {country.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    placeholder="Enter your phone number"
                    value={brochureFormData.phone}
                    onChange={(e) =>
                      handleBrochureInputChange("phone", e.target.value)
                    }
                    className="flex-1 p-3 border border-gray-300 rounded-md text-gray-800 text-sm md:text-base"
                    disabled={isBrochureSubmitting}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">
                  City <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter your City"
                  value={brochureFormData.city}
                  onChange={(e) =>
                    handleBrochureInputChange("city", e.target.value)
                  }
                  className="w-full p-3 border border-gray-300 rounded-md text-gray-800 text-sm md:text-base"
                  disabled={isBrochureSubmitting}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isBrochureSubmitting}
                className={`w-full py-3 md:py-4 rounded-md font-semibold text-sm md:text-base transition ${isBrochureSubmitting
                    ? "bg-gray-400 cursor-not-allowed text-white"
                    : "bg-blue-600 hover:bg-blue-700 text-white"
                  }`}
              >
                {isBrochureSubmitting ? "Processing..." : "Download"}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

interface InquiryInputProps {
  label: string;
  input: {
    type: string;
    name: string;
    placeholder?: string;
  };
  value: string;
  onChange: (name: string, value: string) => void;
  disabled: boolean;
}

const InquiryInput: React.FC<InquiryInputProps> = ({
  label,
  input,
  value,
  onChange,
  disabled,
}) => {
  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    onChange(
      input.name === "Your question"
        ? "question"
        : input.name.toLowerCase().replace(/\s/g, ""),
      event.target.value
    );
  };

  if (input.type === "textarea") {
    return (
      <div>
        <label
          className="text-sm md:text-base font-light text-white mb-2 block"
          htmlFor={input.name}
        >
          {label}
        </label>
        <textarea
          className="w-full text-sm md:text-base p-2 md:p-3 rounded-md text-gray-800 bg-white border border-gray-300 placeholder-gray-500 min-h-[100px] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          name={input.name}
          id={input.name}
          placeholder={input.placeholder}
          value={value}
          onChange={handleChange}
          disabled={disabled}
        />
      </div>
    );
  }

  return (
    <div>
      <label
        className="text-sm md:text-base font-light text-white mb-2 block"
        htmlFor={input.name}
      >
        {label}
      </label>
      <input
        className="w-full text-sm md:text-base p-2 md:p-3 rounded-md text-gray-800 bg-white border border-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        type={input.type}
        name={input.name}
        id={input.name}
        placeholder={input.placeholder}
        value={value}
        onChange={handleChange}
        disabled={disabled}
      />
    </div>
  );
};
