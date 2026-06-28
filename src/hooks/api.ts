import axios from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';

// 1. Core Axios Instance (Unchanged)
const api = axios.create({
  baseURL: 'https://fakestoreapi.com',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    console.log('Request:', config.method, config.url);
    return config;
  },
  (error: unknown) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  // TanStack Query needs the error rejected to trigger its error states
  (error: Error) => {
    console.error('API Error:', error.message);
    return Promise.reject(error);
  }
);
