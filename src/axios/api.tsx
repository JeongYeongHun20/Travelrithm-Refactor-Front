import axios, { AxiosError } from 'axios';
const LOGIN_PAGE = '/';

const api = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/api`,
  withCredentials: true, 
});

api.interceptors.request.use(
  (config) => {
    console.log(`📡 [API 요청] ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.log("⚠️ 인증이 만료되었거나 쿠키가 없습니다.");
      
    }

    return Promise.reject(error);
  }
);
export { AxiosError };
export default api;