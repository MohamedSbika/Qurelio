import { jwtDecode } from "jwt-decode";

const apiUrl = 'http://localhost:3001/users'; 

export async function signIn(email, password) {
    try {
        const response = await fetch(`${apiUrl}/signin`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });
        if (!response.ok) {
            throw new Error('Failed to sign in');
        }
        const data = await response.json();
        localStorage.setItem('accessToken', data.accessToken);
        localStorage.setItem('refreshToken', data.refreshToken);

        localStorage.setItem('email', data.email);
        localStorage.setItem('roles', JSON.stringify(data.roles));

    } catch (error) {
        console.error('Sign in error:', error);
        throw error;
    }
}

export async function signUp(firstName, lastName,email, password) {
    try {
        const response = await fetch(`${apiUrl}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ firstName, lastName, email, password }),
        });
        if (!response.ok) {
            throw new Error('Failed to sign up');
        }
        const data = await response.json();
        return data; 
    } catch (error) {
        console.error('Sign up error:', error);
        throw error; 
    }
}

export function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('accessToken');
}

export function getCurrentUser() {
    try {
        const token = localStorage.getItem('accessToken'); // Ensure you are retrieving the access token
        const roles = localStorage.getItem('roles');

        if (!token) {
            console.log('No token found in localStorage');
            return null;
        }
        console.log('Token from localStorage:', token); // Log the token

        // Decode and return the token payload
        return jwtDecode(token,roles);
    } catch (error) {
        console.error('Error decoding token:', error);
        return null;
    }
}

export function getJwt() {
    console.log('aaaaaaaaaaaaaaaaaaaaaaa')
    return localStorage.getItem('token');
}

