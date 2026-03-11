import axios from "axios";
import { Params } from "../types/filter";
import { API } from "../config/config";

export const getComplianceArea = async (params: Params) => {
  const res = await axios.get(`${API}/compliance/areas`, {
    params: {
      from: params.from,
      to: params.to,
      areas: params.areas?.join(","),
    },
  });
  return res.data.data;
};

export const getComplianceStore = async (params: Params) => {
  const res = await axios.get(`${API}/compliance/products/areas`, {
    params: {
      from: params.from,
      to: params.to,
      areas: params.areas?.join(","),
    },
  });
  return res.data.data;
};
