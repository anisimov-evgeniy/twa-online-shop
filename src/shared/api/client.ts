import { Configuration, AuthApi, ProductApi, FilterApi } from '@/generated';
import axios, { AxiosHeaders } from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';

const basePath = import.meta.env.VITE_API_BASE || '/api/v1';

export const axiosInstance = axios.create({ baseURL: basePath });

axiosInstance.interceptors.request.use((cfg: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    cfg.headers ??= new AxiosHeaders();
    cfg.headers.set('Authorization', `Bearer ${token}`);
  }
  return cfg;
});

const config = new Configuration({ basePath });

export const authApi = new AuthApi(config, undefined, axiosInstance);
export const productApi = new ProductApi(config, undefined, axiosInstance);
export const filterApi = new FilterApi(config, undefined, axiosInstance);
