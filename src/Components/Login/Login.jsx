import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();
        // Add login logic here
        console.log("Email/Username:", email);
        console.log("Password:", password);
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center text-purple-600">
                    Log In
                </h2>

                <form onSubmit={handleLogin} className="space-y-4">
                    {/* Email/Username */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-700">
                            Email or Username
                        </label>
                        <input
                            type="text"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter email or username"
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
                        className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-lg transition"
                    >
                        Log In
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
