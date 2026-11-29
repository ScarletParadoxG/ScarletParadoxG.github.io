"use client";
import { useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import { createUser } from "../lib/accounts";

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
    <div>
        <div>
            <h1>Signup Page</h1>    
        </div>
         <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <input
              type="text"
              placeholder="Enter User Name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="p-4 bg-[#FEFAE0] border border-[#8B5A2B] text-center rounded-full text-[#4A2C1A] placeholder:text-[#8B5A2B]"
              style={{ fontFamily: "Cambria, serif" }}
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

            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="p-4 bg-[#FEFAE0] border border-[#8B5A2B] text-center rounded-full text-[#4A2C1A] placeholder:text-[#8B5A2B]"
              style={{ fontFamily: "Cambria, serif" }}
            />

            <input
             type="email"
             placeholder="Enter Email"
             value={email}
             onChange={(e) => setEmail(e.target.value)}
             required
            />

            <button
              type="submit"
              disabled={loading}
              className="p-4 bg-[#FEFAE0] border border-[#8B5A2B] text-[#B15727] text-xl rounded-full"
            >
              {loading ? "Creating Account..." : "Sign Up"}
            </button>
            {error && (
            <p role="alert" className="text-red-600">
            {error}
             </p>
             )}

            {message && (
             <p role="status" className="text-green-700">
              {message}
            </p>
             )}
            </form>
            <p>Already have an account?
            {' '}
            <Link to="/login">Login here!</Link>
            </p>
    </div>
    )
}