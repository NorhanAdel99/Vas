import axios from "axios";
// import { useAuthStore } from '@/stores/auth';
export const useApi = () => {
  const baseURL = "https://vasapps.com/api/";


  if (process.client) {
    axios.defaults.headers.lang = localStorage.getItem("lang") || "ar";
  }

  return axios.create({
    baseURL
   
  });
};