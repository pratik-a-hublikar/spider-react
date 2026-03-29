import { postSync } from './backend';

const login = async (email, password) => {
    const response = await postSync('/api/login', {
        email,
        password
    });
    // If it's 200 response, we can assume it's a successful login, otherwise we can handle it as an error
    if (response?.error) {
        alert(response.error);
    }
    return response.data;
};

export default login;