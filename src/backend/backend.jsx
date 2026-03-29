
// GET request
export const getSync = (endpoint) => {
    try {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', `${endpoint}`, false);
        xhr.send();
        return JSON.parse(xhr.responseText);
    } catch (error) {
        console.error('GET Sync Error:', error);
        return JSON.parse({"error": "Something went wrong,Please try again later", "details": error.message});
    }
};

export const getAsync = async (endpoint) => {
    try {
        const response = await fetch(`${endpoint}`);
        return await response.json();
    } catch (error) {
        console.error('GET Async Error:', error);
        return JSON.parse({"error": "Something went wrong,Please try again later", "details": error.message});
    }
};

// POST request
export const postSync = (endpoint, data) => {
    try {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', `${endpoint}`, false);
        xhr.setRequestHeader('Content-Type', 'application/json');
        xhr.send(JSON.stringify(data));
        if (xhr.status === 200) {
            return JSON.parse(xhr.responseText);
        } else {
            // we can return a structured error object instead of throwing an error
            return JSON.parse(JSON.stringify({"error": "Non Success response", "status": xhr.status}));
        }
    } catch (error) {
        // we can return a structured error object instead of throwing an error
        return JSON.parse({"error": "Something went wrong,Please try again later", "details": error.message});
    }
};

export const postAsync = async (endpoint, data) => {
    try {
        const response = await fetch(`${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        return await response.json();
    } catch (error) {
        console.error('POST Async Error:', error);
        return JSON.parse({"error": "Something went wrong,Please try again later", "details": error.message});
    }
};

// UPDATE request
export const updateSync = (endpoint, data) => {
    try {
        const xhr = new XMLHttpRequest();
        xhr.open('PUT', `${endpoint}`, false);
        xhr.setRequestHeader('Content-Type', 'application/json');
        xhr.send(JSON.stringify(data));
        return JSON.parse(xhr.responseText);
    } catch (error) {
        console.error('UPDATE Sync Error:', error);
        return JSON.parse({"error": "Something went wrong,Please try again later", "details": error.message});
    }
};

export const updateAsync = async (endpoint, data) => {
    try {
        const response = await fetch(`${endpoint}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        return await response.json();
    } catch (error) {
        console.error('UPDATE Async Error:', error);
        return JSON.parse({"error": "Something went wrong,Please try again later", "details": error.message});
    }
};

// DELETE request
export const deleteSync = (endpoint) => {
    try {
        const xhr = new XMLHttpRequest();
        xhr.open('DELETE', `${endpoint}`, false);
        xhr.send();
        return JSON.parse(xhr.responseText);
    } catch (error) {
        console.error('DELETE Sync Error:', error);
        return JSON.parse({"error": "Something went wrong,Please try again later", "details": error.message});
    }
};

export const deleteAsync = async (endpoint) => {
    try {
        const response = await fetch(`${endpoint}`, {
            method: 'DELETE',
        });
        return await response.json();
    } catch (error) {
        console.error('DELETE Async Error:', error);
        return JSON.parse({"error": "Something went wrong,Please try again later", "details": error.message});
    }
};