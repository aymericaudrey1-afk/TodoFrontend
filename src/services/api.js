
const API_URL = "https://backending-fj9t.onrender.com";

export async function loginUser(email, password) {
    const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Erreur de connexion");
    }

    return data;
}

export async function registerUser(name, email, password) {
    const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, password })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Erreur d'inscription");
    }

    return data;
}

export async function getTodos(token) {
    const response = await fetch(`${API_URL}/api/todos`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Impossible de récupérer les tâches");
    }

    return data;
}

export async function createTodo(token, title) {
    const response = await fetch(`${API_URL}/api/todos`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ title })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Impossible de créer la tâche");
    }

    return data;
}

export async function deleteTodo(token, id) {
    const response = await fetch(`${API_URL}/api/todos/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Impossible de supprimer la tâche");
    }

    return data;
}
