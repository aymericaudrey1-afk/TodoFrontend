
import React, { useState, useEffect } from "react";
import { getTodos, createTodo, deleteTodo } from "../services/api";
import "./dashboard.css";

function Dashboard() {
    const [todos, setTodos] = useState([]);
    const [title, setTitle] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");

    useEffect(() => {
        const loadTodos = async () => {
            try {
               const data = await getTodos(token);
                console.log("Réponse du serveur :", data);
                setTodos(data.todos);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadTodos();
    }, [token]);

    const handleAddTodo = async (e) => {
        e.preventDefault();

        try {
            const newTodo = await createTodo(token, title);
            setTodos(data.todos);
            setTitle("");
            setError("");
        } catch (err) {
            setError(err.message);
        }
    };

    const handleDeleteTodo = async (id) => {
        try {
            await deleteTodo(token, id);
            setTodos(todos.filter((todo) => todo._id !== id));
            setError("");
        } catch (err) {
            setError(err.message);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        window.location.reload();
    };

    return (
        <div className="dashboard-page">
            <aside className="sidebar">
                <h2 className="logo">Todo<span>S.</span></h2>

                <div className="sidebar-menu">
                    <p className="menu-label">MENU</p>
                    <div className="menu-active">▦ Dashboard</div>
                    <div className="menu-item">✓ Mes tâches</div>
                </div>

                <button className="logout-btn" onClick={handleLogout}>
                    ↪ Se déconnecter
                </button>
            </aside>

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <p className="welcome-text">ESPACE PERSONNEL</p>
                        <h1>Mon Dashboard</h1>
                        <p className="dashboard-subtitle">
                            Organise tes journées, une tâche à la fois.
                        </p>
                    </div>

                    <div className="profile-circle">U</div>
                </header>

                <section className="stats-card">
                    <div>
                        <p>Total des tâches</p>
                        <h2>{todos.length}</h2>
                    </div>
                    <div className="stats-icon">✓</div>
                </section>

                <section className="tasks-section">
                    <div className="section-heading">
                        <div>
                            <h2>Mes tâches</h2>
                            <p>Tout ce que tu dois accomplir.</p>
                        </div>
                    </div>

                    <form className="todo-form" onSubmit={handleAddTodo}>
                        <input
                            type="text"
                            placeholder="Quelle est ta prochaine tâche ?"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                        <button type="submit">+ Ajouter</button>
                    </form>

                    {error && <p className="dashboard-error">{error}</p>}

                    {loading ? (
                        <p className="empty-message">Chargement des tâches...</p>
                    ) : todos.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-icon">✦</div>
                            <h3>Aucune tâche pour le moment</h3>
                            <p>Ajoute ta première tâche pour commencer.</p>
                        </div>
                    ) : (
                        <div className="todo-list">
                            {todos.map((todo) => (
                                <div className="todo-card" key={todo._id}>
                                    <div className="todo-dot"></div>
                                    <span>{todo.title}</span>
                                    <button
                                        className="delete-btn"
                                        onClick={() => handleDeleteTodo(todo._id)}
                                    >
                                        Supprimer
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default Dashboard;
