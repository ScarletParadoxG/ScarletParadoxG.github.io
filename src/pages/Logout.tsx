import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { supabase } from "../lib/supabase";
import Alert from "../components/Alert";
import AuthCard from "../components/AuthCard";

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
        <AuthCard
            title="Log out"
            description="Are you sure you want to log out?"
        >
            <div className="flex flex-col gap-5">
                {error && <Alert tone="error">{error}</Alert>}

                <button
                    type="button"
                    className="btn-primary w-full"
                    onClick={handleLogout}
                    disabled={loading}
                >
                    {loading ? "Logging out..." : "Log out"}
                </button>
            </div>
        </AuthCard>
    );
}
