import axios from "axios";

export const reachRequest = (apiKey) => axios.create({
  // Timeout 30p
  baseURL: "https://api.reach.livetiles.io",
  timeout: 30 * 60 * 1000,
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${apiKey}`
  },
});