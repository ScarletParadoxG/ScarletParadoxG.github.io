import { useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import { createUser } from "../lib/accounts";
import Alert from "../components/Alert";
import AuthCard from "../components/AuthCard";

export default function Signup() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [email, setEmail] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setError("");
    setMessage("");

     if (!username.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError("Please fill out all fields.");
      return;
     }

    if (password !== confirmPassword) {
     setError("Passwords do not match!");
     return;
     } 
     
    if (password.length < 6) {
        setError("Password must be at least 6 characters.")
        return;
    }

    setLoading(true);

     try {
        const newUser = await createUser(
        username,
        email,
        password
    );

    setMessage(
        `Account created successfully! Welcome to OpenAux, ${newUser.username}!`
    );

    setUsername("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");

    navigate("/login");

    } catch (error) {
        setError(
        error instanceof Error
            ? error.message
            : "Could not create account."
         );
    } finally {
        setLoading(false);
    }
    }
    return (
        <AuthCard
            title="Create your account"
            description="Sign up to start making playlists."
            footer={
                <p>
                    Already have an account?{" "}
                    <Link to="/login" className="text-link">
                        Log in here
                    </Link>
                </p>
            }
        >
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                    <label htmlFor="signup-username" className="field-label">
                        Username
                    </label>
                    <input
                        id="signup-username"
                        type="text"
                        className="field-input"
                        placeholder="Enter username"
                        autoComplete="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="signup-email" className="field-label">
                        Email
                    </label>
                    <input
                        id="signup-email"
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
                    <label htmlFor="signup-password" className="field-label">
                        Password
                    </label>
                    <input
                        id="signup-password"
                        type="password"
                        className="field-input"
                        placeholder="Enter password"
                        autoComplete="new-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <p className="field-hint">Must be at least 6 characters.</p>
                </div>

                <div>
                    <label htmlFor="signup-confirm" className="field-label">
                        Confirm password
                    </label>
                    <input
                        id="signup-confirm"
                        type="password"
                        className="field-input"
                        placeholder="Confirm password"
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                </div>

                {error && <Alert tone="error">{error}</Alert>}
                {message && <Alert tone="success">{message}</Alert>}

                <button
                    type="submit"
                    className="btn-primary mt-2 w-full"
                    disabled={loading}
                >
                    {loading ? "Creating account..." : "Sign up"}
                </button>
            </form>
        </AuthCard>
    );
}
