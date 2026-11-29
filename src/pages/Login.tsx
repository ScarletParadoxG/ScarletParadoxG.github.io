import { useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from "../lib/accounts";
import Alert from "../components/Alert";
import AuthCard from "../components/AuthCard";

export default function Login() {
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        setError("");

        if (!email.trim() || !password.trim()) {
        setError("Please fill out all fields.");
        return;
        }

        setLoading(true);
        try {
            await loginUser(email, password);

            setEmail("");
            setPassword("");

            navigate("/account");
    }
    catch (error) {
        setError(
        error instanceof Error
            ? error.message
            : "Could not login to account."
         );
        } finally {
            setLoading(false);
        }
    }
    return (
        <AuthCard
            title="Log in to OpenAux"
            footer={
                <p>
                    Don't have an account?{" "}
                    <Link to="/signup" className="text-link">
                        Sign up here
                    </Link>
                </p>
            }
        >
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                    <label htmlFor="login-email" className="field-label">
                        Email
                    </label>
                    <input
                        id="login-email"
                        type="email"
                        className="field-input"
                        placeholder="Enter email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="login-password" className="field-label">
                        Password
                    </label>
                    <input
                        id="login-password"
                        type="password"
                        className="field-input"
                        placeholder="Enter password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                {error && <Alert tone="error">{error}</Alert>}

                <button
                    type="submit"
                    className="btn-primary mt-2 w-full"
                    disabled={loading}
                >
                    {loading ? "Logging in..." : "Log in"}
                </button>
            </form>
        </AuthCard>
    );
}
