import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../supabaseClient.js";
import toast from "react-hot-toast";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        const loadingToast = toast.loading("Logging in...");

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            toast.dismiss(loadingToast);

            if (error) throw error;

            // Save session in localStorage (optional, Supabase also handles internally)
            if (data.session) {
                localStorage.setItem("userSession", JSON.stringify(data.session));
            }

            toast.success("Login successful!");
            navigate("/Task");

        } catch (err) {
            toast.dismiss();
            toast.error(err.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center text-purple-600">
                    Log In
                </h2>

                <form onSubmit={handleLogin} className="space-y-4">
                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-700">
                            Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                            required
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-700">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password"
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                            required
                        />
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-lg transition ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
                    >
                        {loading ? "Logging in..." : "Log In"}
                    </button>
                </form>

                {/* Extra Options */}
                <div className="flex justify-between mt-4 text-sm">
                    <Link
                        to="/forgot-password"
                        className="text-purple-600 hover:underline"
                    >
                        Forgot Password?
                    </Link>
                    <Link
                        to="/register"
                        className="text-purple-600 hover:underline"
                    >
                        Create New
                    </Link>
                </div>
            </div>
        </div>
    );
}
