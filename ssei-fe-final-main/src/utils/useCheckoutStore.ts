import { create } from "zustand";

interface CheckoutData {
  name: string;
  email: string;
  countryCode: string;
  phoneNumber: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  pinCode: string;
}

interface CheckoutStore {
  formData: CheckoutData;
  setFormData: (data: Partial<CheckoutData>) => void;
  clearForm: () => void;
}

export const useCheckoutStore = create<CheckoutStore>((set) => ({
  formData: {
    name: "",
    email: "",
    countryCode: "+91",
    phoneNumber: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    country: "",
    pinCode: "",
  },
  setFormData: (data) =>
    set((state) => ({ formData: { ...state.formData, ...data } })),
  clearForm: () =>
    set({
      formData: {
        name: "",
        email: "",
        countryCode: "+91",
        phoneNumber: "",
        addressLine1: "",
        addressLine2: "",
        city: "",
        state: "",
        country: "",
        pinCode: "",
      },
    }),
}));
