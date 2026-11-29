import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { supabase } from "../lib/supabase";

export default function Logout() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    async function handleLogout() {
        setLoading(true);
        setError("");

        try {
            const {error} = await supabase.auth.signOut();
            if (error) throw error;
            navigate("/login");
        } catch (err) {
            setError (err instanceof Error ? err.message : "Could not log out."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <h1>Logout</h1>
            <p>Are you sure you want to log out?</p>

            <button
                type="button"
                onClick={handleLogout}
                disabled={loading}
                >
                {loading ? "Logging out..." : "Log Out"}
            </button>

            {error && (
                <p role="alert" className="text-red-600">
                    {error}
                </p>
            )}
        </div>
    )
}