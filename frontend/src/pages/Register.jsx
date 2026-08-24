import { useState } from "react";
import api from "../services/api";

function Register() {

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async () => {

        try {

            const response = await api.post("/register", {
                username,
                email,
                password
            });

            alert(response.data.message);

        } catch (error) {
    console.error("Registration error:", error);

    const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Registration failed. Please try again.";

    alert(message);
}

    };

    return (
    <div className="container d-flex justify-content-center align-items-center vh-100">

        <div className="card shadow p-4" style={{ width: "400px" }}>

            <h2 className="text-center mb-4">
                📝 Create Account
            </h2>

            <div className="mb-3">
                <label className="form-label">Username</label>

                <input
                    type="text"
                    className="form-control"
                    placeholder="Enter username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Email</label>

                <input
                    type="email"
                    className="form-control"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Password</label>

                <input
                    type="password"
                    className="form-control"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            <button
                className="btn btn-success w-100"
                onClick={handleRegister}
            >
                Register
            </button>

            <p className="text-center mt-3 mb-0">
                Already have an account?{" "}
                <a href="/">Login</a>
            </p>

        </div>

    </div>
);
}

export default Register;