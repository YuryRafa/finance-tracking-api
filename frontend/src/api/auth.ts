import apiClient from "../lib/api";
import type { LoginDto, RegisterDto } from "../types/auth";

export const register = async ({name, email, password}: RegisterDto) => {
    const response = await apiClient.post('/auth/register', { name, email, password });
    return response.data;
};

export const login = async ({email, password}: LoginDto) => {
    const response = await apiClient.post('/auth/login', { email, password });
    return response.data;
};