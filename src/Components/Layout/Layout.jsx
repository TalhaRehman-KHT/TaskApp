import React, { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { FaHome, FaInfoCircle, FaTasks, FaCog } from 'react-icons/fa';

export default function Layout() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userAvatarUrl] = useState("https://via.placeholder.com/40");

    return (
        <div className="flex min-h-screen">
            {/* Sidebar */}
            <aside className="bg-gray-800 text-white flex flex-col p-4 transition-all duration-300 w-16 md:w-60">
                <h1 className="text-xl font-bold mb-6 hidden md:block">Base</h1>

                <nav className="flex flex-col gap-3 flex-1">
                    <Link to="/" className="hover:bg-gray-700 px-3 py-2 rounded flex items-center gap-2">
                        <FaHome size={20} />
                        <span className="hidden md:inline">Home</span>
                    </Link>
                    <Link to="/about" className="hover:bg-gray-700 px-3 py-2 rounded flex items-center gap-2">
                        <FaInfoCircle size={20} />
                        <span className="hidden md:inline">About</span>
                    </Link>
                    <Link to="/task" className="hover:bg-gray-700 px-3 py-2 rounded flex items-center gap-2">
                        <FaTasks size={20} />
                        <span className="hidden md:inline">Task</span>
                    </Link>

                    {/* Settings at bottom */}
                    <div className="mt-auto">
                        <Link to="/settings" className="hover:bg-gray-700 px-3 py-2 rounded flex items-center gap-2">
                            <FaCog size={20} />
                            <span className="hidden md:inline">Settings</span>
                        </Link>
                    </div>
                </nav>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col">
                {/* Navbar */}
                <header className="bg-gradient-to-br from-purple-600 to-pink-500 text-white px-6 py-4 flex justify-between items-center shadow-md">
                    <h1 className="text-lg font-bold">Task</h1>
                    <nav className="flex gap-6 items-center">
                        <Link to="/" className="hover:underline">Home</Link>
                        <Link to="/about" className="hover:underline">About</Link>
                        <Link to="/task" className="hover:underline">Task</Link>

                        {isLoggedIn ? (
                            <img
                                src={userAvatarUrl}
                                alt="User Avatar"
                                className="w-10 h-10 rounded-full border-2 border-white object-cover"
                            />
                        ) : (
                            <Link
                                to="/login"
                                className="bg-white text-purple-600 px-4 py-2 rounded-lg font-medium hover:text-black hover:bg-gray-300 transition"
                            >
                                Log In
                            </Link>
                        )}
                    </nav>
                </header>

                {/* Page Content */}
                <main className="p-6 bg-gray-100 flex-1 w-full">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
