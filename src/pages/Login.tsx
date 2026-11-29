"use client";
import { useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from "../lib/supabase";
import { loginUser } from "../lib/accounts";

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
    <div>
        <h1>Login page</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">

            <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="p-4 bg-[#FEFAE0] border border-[#8B5A2B] text-center rounded-full text-[#4A2C1A] placeholder:text-[#8B5A2B]"
              style={{ fontFamily: "Cambria, serif" }}
            />

            <button
              type="submit"
              disabled={loading}
              className="p-4 bg-[#FEFAE0] border border-[#8B5A2B] text-[#B15727] text-xl rounded-full"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
            {error && (
            <p role="alert" className="text-red-600">
            {error}
             </p>
             )}
            </form>
        <p>Don't have an account?
        {' '}
        <Link to="/signup">Sign up here!</Link>
        </p>
    </div>
    )
}
