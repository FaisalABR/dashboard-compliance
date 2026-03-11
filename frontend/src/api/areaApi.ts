import axios from "axios";
import { API } from "../config/config";

export const getAreas = async () => {
  const res = await axios.get(`${API}/areas`);
  return res.data.data;
};
