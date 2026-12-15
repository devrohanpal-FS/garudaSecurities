import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL?.trim() || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

export const submitLead = async (formData) => {
  try {
    const response = await API.post('/leads', formData);
    const data = response?.data;

    if (!data || data.success !== true) {
      return {
        success: false,
        message:
          data?.message ||
          'Enquiry could not be confirmed by the server. Please call or WhatsApp +91 87662 69731.',
      };
    }

    return data;
  } catch (error) {
    const serverMessage = error?.response?.data?.message;
    const status = error?.response?.status;
    return {
      success: false,
      status,
      code: error?.response?.data?.code || 'REQUEST_FAILED',
      message:
        serverMessage ||
        'Unable to reach the enquiry server right now. Please call or WhatsApp +91 87662 69731 directly.',
    };
  }
};

export default API;
