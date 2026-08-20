"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import Navbar from "../../../components/Navbar";
import ProtectedRoute from "../../../components/ProtectedRoute";
import TaskForm from "../../../components/TaskForm";

import {
    getTask,
    deleteTask,
} from "../../../services/taskService";

export default function TaskDetailPage() {
    const params = useParams();
    const router = useRouter();

    const [task, setTask] = useState(null);
    const [loading, setLoading] =
        useState(true);
    const [editing, setEditing] =
        useState(false);
    const [error, setError] =
        useState("");

    const loadTask = async () => {
        try {
            setLoading(true);

            const data = await getTask(params.id);

            setTask(data);
        } catch (err) {
            console.error(err);

            setError(
                err.response?.data?.message ||
                "Unable to load task"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (params.id) {
            loadTask();
        }
    }, [params.id]);

    const handleDelete = async () => {
        const confirmed = window.confirm(
            "Delete this task?"
        );

        if (!confirmed) return;

        try {
            await deleteTask(params.id);

            router.push("/dashboard");
        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to delete task"
            );
        }
    };

    return (
        <ProtectedRoute>
            <Navbar />

            <main className="detail-page">
                {loading && (
                    <div className="loading">
                        Loading task...
                    </div>
                )}

                {error && (
                    <div className="error">
                        {error}
                    </div>
                )}

                {!loading && task && !editing && (
                    <div className="detail-card">
                        <div className="detail-header">
                            <h1>{task.title}</h1>

                            <span
                                className={`status ${task.status}`}
                            >
                                {task.status}
                            </span>
                        </div>

                        <p>
                            {task.description ||
                                "No description"}
                        </p>

                        <div className="detail-info">
                            <p>
                                <strong>Priority:</strong>{" "}
                                {task.priority}
                            </p>

                            <p>
                                <strong>Due Date:</strong>{" "}
                                {task.dueDate
                                    ? new Date(
                                        task.dueDate
                                    ).toLocaleDateString()
                                    : "Not set"}
                            </p>

                            <p>
                                <strong>Location:</strong>{" "}
                                {task.location ||
                                    "Not specified"}
                            </p>
                        </div>

                        {task.attachmentUrl && (
                            <div className="attachment">
                                <h3>Attachment</h3>

                                <a
                                    href={task.attachmentUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    Open Attachment
                                </a>
                            </div>
                        )}

                        {task.weather && (
                            <div className="weather-card">
                                <h3>
                                    Current Weather
                                </h3>

                                <p>
                                    Temperature:{" "}
                                    {task.weather.temperature}°C
                                </p>

                                <p>
                                    Condition:{" "}
                                    {task.weather.description}
                                </p>

                                <p>
                                    Humidity:{" "}
                                    {task.weather.humidity}%
                                </p>

                                <p>
                                    Wind:{" "}
                                    {task.weather.windSpeed} m/s
                                </p>
                            </div>
                        )}

                        <div className="task-actions">
                            <button
                                onClick={() =>
                                    setEditing(true)
                                }
                            >
                                Edit
                            </button>

                            <button
                                className="danger"
                                onClick={handleDelete}
                            >
                                Delete
                            </button>

                            <button
                                onClick={() =>
                                    router.push("/dashboard")
                                }
                            >
                                Back
                            </button>
                        </div>
                    </div>
                )}

                {!loading && task && editing && (
                    <TaskForm
                        task={task}
                        onSuccess={() => {
                            setEditing(false);
                            loadTask();
                        }}
                        onCancel={() =>
                            setEditing(false)
                        }
                    />
                )}
            </main>
        </ProtectedRoute>
    );
}