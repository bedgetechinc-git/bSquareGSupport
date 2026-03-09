import axios from "axios";

export const loginApi = (data) => {
    return axios.post("http://localhost:5000/api/auth/login", data);
};

export const logoutApi = (token) => {
    return axios.post(
        "http://localhost:5000/api/auth/logout",
        {},
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
};
