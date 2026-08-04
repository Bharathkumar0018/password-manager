import { useState } from "react";
import api from "../services/api";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

const handleLogin = async () => {

    try {

        const response = await api.post("/login", {
            email,
            password
        });

        // Save logged-in user
        localStorage.setItem("user_id", response.data.user_id);
        localStorage.setItem("username", response.data.username);
        localStorage.setItem("token", response.data.access_token);

        window.location.href = "/dashboard";

    } catch (error) {

        if (error.response) {
            alert(error.response.data.message);
        } else {
            alert("Cannot connect to backend");
        }

    }

};

    return (
    <div className="container d-flex justify-content-center align-items-center vh-100">

        <div className="card shadow p-4" style={{ width: "400px" }}>

            <h2 className="text-center mb-4">
                🔐 Password Manager
            </h2>

            <div className="mb-3">
                <label className="form-label">Email</label>

                <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Password</label>

                <input
                    type="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            <button
                className="btn btn-primary w-100"
                onClick={handleLogin}
            >
                Login
            </button>

            <p className="text-center mt-3 mb-0">
                Don't have an account?{" "}
                <a href="/register">Register</a>
            </p>

        </div>

    </div>
);
}

export default Login;