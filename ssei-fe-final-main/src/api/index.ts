import axios, { AxiosInstance } from "axios";
import { API_ENDPOINTS } from "./endpoints";
import { useAuthStore } from "utils/auth";
export const MOODLE_TOKEN = "6ed5647e0a06379844961c4ffa1cdeaf";
interface ApiInstance extends AxiosInstance {
  authorize: (token: string) => void;
}
export const baseUrl = "http://13.234.37.66:1337";

const api = axios.create({
  baseURL: API_ENDPOINTS.baseUrl,
  timeout: 10000,
  params: {
    wstoken:process.env.MOODLE_TOKEN?? "6ed5647e0a06379844961c4ffa1cdeaf",
    moodlewsrestformat: "json",
  },
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
}) as ApiInstance;

export const adminApi = axios.create({
  baseURL: API_ENDPOINTS.adminUrl,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
    Authorization:
      "Bearer e26b7080fc89626ec203265fc46cee4fc0af75ba5a00109355fd453b65c680d342649245580e39d3e2b726976892eacb0aaf960232efb6849239ba0ddca09f08f65bb3f4c1a83fdfca1a5b0a5b62fdb04ce118ee34cf7265f0a7af0c18a69c9de52ef8f3129474a4424620527c41e4ce18eb4a2ee64c50ab6edc97fcf8526001",
  },
  params:{}
});

api.authorize = function (token) {
  return (api.defaults.headers.common["Authorization"] = "Bearer " + token);
};

api.interceptors.request.use((config)=>{
    const token = useAuthStore.getState().token??'6ed5647e0a06379844961c4ffa1cdeaf'
    config.params['wstoken'] = token
    return config
})

api.interceptors.response.use((response)=>{
  const data = response.data
  if(data?.errorcode=="invalidtoken"){
    useAuthStore.getState().logout()
    window.location.href = "/login"
    return {...response,data:null }
  }
  return response;
}, (err) => {
  console.log(err,"error")
  throw err;
});

export default api;
