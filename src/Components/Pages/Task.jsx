import React, { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";

export default function Task() {
    const [user, setUser] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");
    const [editingTaskId, setEditingTaskId] = useState(null);
    const [editedTitle, setEditedTitle] = useState("");

    // Check if user is logged in
    useEffect(() => {
        const fetchUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (session?.user) {
                setUser(session.user);
                fetchTasks(session.user.id);
            } else {
                setUser(null);
            }
        };
        fetchUser();
    }, []);

    // Fetch tasks for the logged-in user
    const fetchTasks = async (userId) => {
        const { data, error } = await supabase
            .from("tasks")
            .select("*")
            .eq("user_id", userId)
            .order("created_at", { ascending: false });

        if (error) console.error("Error fetching tasks:", error);
        else setTasks(data);
    };

    // Add a task
    const addTask = async (e) => {
        e.preventDefault();
        if (!newTask.trim()) return;

        const { data, error } = await supabase
            .from("tasks")
            .insert([{ title: newTask, user_id: user.id, completed: false }])
            .select();

        if (error) console.error("Error adding task:", error);
        else {
            setTasks([data[0], ...tasks]);
            setNewTask("");
        }
    };

    // Toggle completion
    const toggleTaskCompletion = async (taskId, checked) => {
        const { error } = await supabase
            .from("tasks")
            .update({ completed: checked })
            .eq("id", taskId);

        if (error) console.error("Error updating task:", error);
        else setTasks(tasks.map(t => t.id === taskId ? { ...t, completed: checked } : t));
    };

    // Start editing a task
    const startEditing = (task) => {
        setEditingTaskId(task.id);
        setEditedTitle(task.title);
    };

    // Save edited task
    const saveTaskChanges = async (taskId) => {
        if (!editedTitle.trim()) return;

        const { error } = await supabase
            .from("tasks")
            .update({ title: editedTitle })
            .eq("id", taskId);

        if (error) console.error("Error saving changes:", error);
        else {
            setTasks(tasks.map(t => t.id === taskId ? { ...t, title: editedTitle } : t));
            setEditingTaskId(null);
            setEditedTitle("");
        }
    };

    // Delete task
    const deleteTask = async (taskId) => {
        const { error } = await supabase
            .from("tasks")
            .delete()
            .eq("id", taskId);

        if (error) console.error("Error deleting task:", error);
        else setTasks(tasks.filter(t => t.id !== taskId));
    };

    if (!user) {
        return (
            <div className="p-6 text-center">
                <h2 className="text-2xl font-bold">You must be logged in to view tasks</h2>
            </div>
        );
    }

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">My Tasks</h2>

            {/* Add Task Form */}
            <form onSubmit={addTask} className="flex gap-2 mb-4">
                <input
                    type="text"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder="Enter new task"
                    className="border px-3 py-2 rounded flex-1"
                />
                <button className="bg-purple-600 text-white px-4 py-2 rounded">
                    Add
                </button>
            </form>

            {/* Task List */}
            <ul className="space-y-2">
                {tasks.map((task) => (
                    <li
                        key={task.id}
                        className="flex justify-between items-center bg-white p-3 rounded shadow"
                    >
                        <div className="flex items-center gap-2 flex-1">
                            {/* Completion Checkbox */}
                            <input
                                type="checkbox"
                                checked={task.completed}
                                onChange={(e) => toggleTaskCompletion(task.id, e.target.checked)}
                            />

                            {/* Editable Title */}
                            {editingTaskId === task.id ? (
                                <input
                                    type="text"
                                    value={editedTitle}
                                    onChange={(e) => setEditedTitle(e.target.value)}
                                    className="border px-2 py-1 rounded flex-1"
                                />
                            ) : (
                                <span className={task.completed ? "line-through text-gray-500" : ""}>
                                    {task.title}
                                </span>
                            )}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2">
                            {editingTaskId === task.id ? (
                                <button
                                    onClick={() => saveTaskChanges(task.id)}
                                    className="bg-green-500 text-white px-2 py-1 rounded"
                                >
                                    Save
                                </button>
                            ) : (
                                <button
                                    onClick={() => startEditing(task)}
                                    className="bg-blue-500 text-white px-2 py-1 rounded"
                                >
                                    Edit
                                </button>
                            )}
                            <button
                                onClick={() => deleteTask(task.id)}
                                className="bg-red-500 text-white px-2 py-1 rounded"
                            >
                                Delete
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
