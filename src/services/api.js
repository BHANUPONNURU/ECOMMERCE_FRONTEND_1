import axios from "axios";

const API = axios.create({
  baseURL: "https://ecommercebackend1-production.up.railway.app"
});

export default API;
