import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const createAppointment = async (data) => {
    const response = await API.post("/appointments", data);
    return response.data;
};
