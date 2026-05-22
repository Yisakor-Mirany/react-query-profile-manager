import axios from "axios";

const BASE_URL = "http://localhost:3001";

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

/** Fetch the singleton profile resource. */
export async function fetchProfile() {
  const { data } = await apiClient.get("/profile");
  return data;
}

/**
 * Replace the profile with updated data via PUT.
 * Simulates a 409 Conflict if the submitted email is "conflict@example.com".
 */
export async function updateProfile(profileData) {
  if (profileData.email === "conflict@example.com") {
    // Manually construct a rejected promise that mimics a server 409 response
    const error = new Error("Request failed with status code 409");
    error.response = { status: 409, data: { message: "Email already exists." } };
    return Promise.reject(error);
  }

  const { data } = await apiClient.put("/profile", profileData);
  return data;
}
