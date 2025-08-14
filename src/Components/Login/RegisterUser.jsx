import React, { useState } from "react";
import { FaGoogle, FaFacebook, FaGithub } from "react-icons/fa";
import { supabase } from "../../supabaseClient.js";
import toast from "react-hot-toast";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function RegisterUser() {

    // 
    const navigate = useNavigate();
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const session = localStorage.getItem("userSession");
        if (session) {
            setIsLoggedIn(true);
        }
    }, []);

    const [formData, setFormData] = useState({
        username: "",
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: "user",
        profileImgUrl: "",
    });
    const [profileImageFile, setProfileImageFile] = useState(null);
    const [loading, setLoading] = useState(false);

    // Handle text input changes
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Handle profile image file input
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setProfileImageFile(file);
            setFormData({ ...formData, profileImgUrl: URL.createObjectURL(file) });
        }
    };

    // Social login handler
    const handleOAuthLogin = async (provider) => {
        try {
            const { error } = await supabase.auth.signInWithOAuth({ provider });
            if (error) throw error;
            toast.success(`Redirecting to ${provider} login...`);
        } catch (err) {
            toast.error(`Login with ${provider} failed: ${err.message}`);
        }
    };



    const handleGoogleLogin = async () => {
        const { error } = await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: "http://localhost:5173/Task" // where user will land after auth
            }
        });

        if (error) {
            console.error(error);
            toast.error("Google login failed");
        }
    };



    // Handle Registration
    const handleRegister = async (e) => {
        e.preventDefault();

        if (!formData.username || !formData.fullName || !formData.email || !formData.password) {
            toast.error("Please fill out all required fields");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        setLoading(true);
        const loadingToast = toast.loading("Creating account...");

        try {
            let profileImageUrl = "";

            // Upload profile image if available
            if (profileImageFile) {
                const fileName = `${Date.now()}-${profileImageFile.name}`;

                const { data: storageData, error: storageError } = await supabase.storage
                    .from("profile-images")
                    .upload(`avatars/${fileName}`, profileImageFile);

                if (storageError) throw storageError;

                const { data: publicUrlData } = supabase
                    .storage
                    .from("profile-images")
                    .getPublicUrl(`avatars/${fileName}`);

                profileImageUrl = publicUrlData.publicUrl;
            }

            // Create new user
            const { data, error } = await supabase.auth.signUp({
                email: formData.email,
                password: formData.password,
                options: {
                    data: {
                        username: formData.username,
                        full_name: formData.fullName,
                        role: formData.role,
                        avatar_url: profileImageUrl,
                    },
                    redirectTo: "http://localhost:5173/Task"
                },
            });

            toast.dismiss(loadingToast);

            if (error) throw error;

            // Save session manually if already logged in
            if (data.session) {
                localStorage.setItem("userSession", JSON.stringify(data.session));
            }

            toast.success("Account created! Redirecting...");
            navigate("/Task");

        } catch (err) {
            toast.dismiss();
            toast.error(`Registration failed: ${err.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center text-purple-600">
                    Create New Account
                </h2>

                <form onSubmit={handleRegister} className="space-y-4">
                    {/* Username */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-700">Username</label>
                        <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            placeholder="Enter username"
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                            required
                        />
                    </div>

                    {/* Full Name */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-700">Full Name</label>
                        <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Enter full name"
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                            required
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-700">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter email"
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                            required
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-700">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter password"
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                            required
                        />
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-700">Confirm Password</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Confirm password"
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                            required
                        />
                    </div>

                    {/* Role */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-700">Role</label>
                        <select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                        >
                            <option value="admin">Admin</option>
                            <option value="user">User</option>
                        </select>
                    </div>

                    {/* Profile Image Upload */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-700">Profile Image</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="w-full hover:text-blue-300"
                        />
                        {formData.profileImgUrl && (
                            <img
                                src={formData.profileImgUrl}
                                alt="Profile Preview"
                                className="mt-3 w-20 h-20 object-cover rounded-full border"
                            />
                        )}
                    </div>

                    {/* Register Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-lg transition ${loading ? "opacity-50 cursor-not-allowed" : ""
                            }`}
                    >
                        {loading ? "Registering..." : "Register"}
                    </button>
                </form>

                {/* Social Login */}
                <div className="mt-6">
                    <p className="text-center text-gray-500 mb-3">Or connect with</p>
                    <div className="flex justify-center gap-4">
                        <button
                            onClick={() => handleGoogleLogin("google")}
                            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                        >
                            <FaGoogle /> Google
                        </button>
                        <button
                            onClick={() => handleOAuthLogin("facebook")}
                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
                        >
                            <FaFacebook /> Facebook
                        </button>
                        <button
                            onClick={() => handleOAuthLogin("github")}
                            className="flex items-center gap-2 bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded-lg transition"
                        >
                            <FaGithub /> GitHub
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
