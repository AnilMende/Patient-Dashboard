const API_URL = import.meta.env.VITE_API_URL;
const API_USERNAME = import.meta.env.VITE_API_USERNAME;
const API_PASSWORD = import.meta.env.VITE_API_PASSWORD;

const getAuthHeader = () => {
  const credentials = `${API_USERNAME}:${API_PASSWORD}`;
  const encodedCredentials = btoa(credentials);

  return `Basic ${encodedCredentials}`;
};

export const getPatients = async () => {
  const response = await fetch(API_URL, {
    method: "GET",
    headers: {
      Authorization: getAuthHeader(),
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json();
};