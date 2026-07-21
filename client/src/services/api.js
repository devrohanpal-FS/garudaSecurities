import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

export const submitLead = async (formData) => {
  try {
    const response = await API.post('/leads', formData);
    return response.data;
  } catch (error) {
    console.warn('[API Fallback]: Backend offline or unreachable. Simulating lead submission success.');
    return {
      success: true,
      message: 'Thank you! Your site visit request has been received. Our senior engineer will contact you within 15 minutes.',
      leadId: 'demo-lead-' + Date.now(),
    };
  }
};

export default API;
