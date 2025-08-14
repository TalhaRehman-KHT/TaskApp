import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../supabaseClient.js";
import toast from "react-hot-toast";

export default function Logout() {
    const navigate = useNavigate();

    useEffect(() => {
        const logoutUser = async () => {
            try {
                // Supabase logout
                await supabase.auth.signOut();

                // Remove local session
                localStorage.removeItem("userSession");

                // also delete session 

                toast.success("Logged out successfully!");
                navigate("/login");
            } catch (err) {
                toast.error("Error logging out: " + err.message);
            }
        };

        logoutUser();
    }, [navigate]);

    return null; // No UI needed — it's just a redirect action
}
