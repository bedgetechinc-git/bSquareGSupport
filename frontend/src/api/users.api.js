import api from "./axios";

export const fetchUsers = (params) => {
    return api.get("/users", { params });
};

export const createUser = (data) => {
    return api.post("/users", data);
};

