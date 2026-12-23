import API_BASE_URL from "./apiConfig";

export const loginUser = async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/api/Auth/login/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email,
            password,
        }),
    });

    if(!response.ok) {
        throw new Error("Login failed. Please check your credentials.")
    }

    const data = await response.json();

    return data.token;
};