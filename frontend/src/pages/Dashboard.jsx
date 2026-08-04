import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {

    const [passwords, setPasswords] = useState([]);
    const [website, setWebsite] = useState("");
    const [websiteUrl, setWebsiteUrl] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [notes, setNotes] = useState("");
    const [search, setSearch] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [visiblePasswords, setVisiblePasswords] = useState({});

    useEffect(() => {

        if (!localStorage.getItem("token")) {
            window.location.href = "/";
            return;
        }

        fetchPasswords();

    }, []);

    const fetchPasswords = async () => {

        try {

            const response = await api.get("/passwords");

            setPasswords(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const addPassword = async () => {

        try {

            if (editingId === null) {

                await api.post("/passwords", {
                    website,
                    website_url: websiteUrl,
                    account_username: username,
                    password,
                    notes
                });

                alert("Password Added");

            } else {

                await api.put(`/passwords/${editingId}`, {
                    website,
                    website_url: websiteUrl,
                    account_username: username,
                    password,
                    notes
                });

                alert("Password Updated");

                setEditingId(null);

            }

            setWebsite("");
            setWebsiteUrl("");
            setUsername("");
            setPassword("");
            setNotes("");

            fetchPasswords();

        } catch (error) {

            console.log(error);

        }

    };

    const deletePassword = async (id) => {

        try {

            await api.delete(`/passwords/${id}`);

            alert("Password Deleted");

            fetchPasswords();

        } catch (error) {

            console.log(error);

            alert("Failed to delete password");

        }

    };

    const editPassword = (item) => {

        setEditingId(item.id);

        setWebsite(item.website);
        setWebsiteUrl(item.website_url);
        setUsername(item.account_username);
        setPassword(item.password);
        setNotes(item.notes);

    };

    const togglePasswordVisibility = (id) => {

        setVisiblePasswords((prev) => ({
            ...prev,
            [id]: !prev[id]
        }));

    };

    const copyPassword = async (password) => {

        try {

            await navigator.clipboard.writeText(password);

            alert("Password copied to clipboard!");

        } catch (error) {

            alert("Failed to copy password");

        }

    };

    return (

        <div className="container mt-4">

            <nav className="navbar navbar-dark bg-dark rounded px-3 mb-4">

                <span className="navbar-brand mb-0 h1">
                    🔐 Password Manager
                </span>

                <div className="d-flex align-items-center">

                    <span className="text-white me-3">
                        Welcome, {localStorage.getItem("username")}
                    </span>

                    <button
                        className="btn btn-danger"
                        onClick={() => {

                            if (window.confirm("Are you sure you want to logout?")) {

                                localStorage.removeItem("token");
                                localStorage.removeItem("user_id");
                                localStorage.removeItem("username");

                                window.location.href = "/";

                            }

                        }}
                    >
                        Logout
                    </button>

                </div>

            </nav>

            <div className="card shadow p-4 mb-4">

                <h3 className="mb-3">
                    {editingId === null ? "Add Password" : "Update Password"}
                </h3>

                <div className="row">

                    <div className="col-md-6 mb-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Website"
                            value={website}
                            onChange={(e) => setWebsite(e.target.value)}
                        />
                    </div>

                    <div className="col-md-6 mb-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Website URL"
                            value={websiteUrl}
                            onChange={(e) => setWebsiteUrl(e.target.value)}
                        />
                    </div>

                    <div className="col-md-6 mb-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>

                    <div className="col-md-6 mb-3">
                        <input
                            type="password"
                            className="form-control"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <div className="col-12 mb-3">
                        <textarea
                            className="form-control"
                            rows="3"
                            placeholder="Notes"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                        />
                    </div>

                    <div className="col-12">
                        <button
                            className="btn btn-primary"
                            onClick={addPassword}
                        >
                            {editingId === null ? "Add Password" : "Update Password"}
                        </button>
                    </div>

                </div>

            </div>

            <div className="mb-3">

                <input
                    type="text"
                    className="form-control"
                    placeholder="🔍 Search by website..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            <div className="card shadow">

                <div className="card-header bg-primary text-white">
                    <h4 className="mb-0">Saved Passwords</h4>
                </div>

                <div className="table-responsive">

                    <table className="table table-striped table-hover align-middle mb-0">

                        <thead className="table-dark">

                            <tr>

                                <th>ID</th>
                                <th>Website</th>
                                <th>Username</th>
                                <th>Password</th>
                                <th>Notes</th>
                                <th>Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {passwords
                                .filter((item) =>
                                    item.website.toLowerCase().includes(search.toLowerCase())
                                )
                                .map((item) => (

                                    <tr key={item.id}>

                                        <td>{item.id}</td>
                                        <td>{item.website}</td>
                                        <td>{item.account_username}</td>

                                        <td>
                                            {visiblePasswords[item.id]
                                                ? item.password
                                                : "********"}
                                        </td>

                                        <td>{item.notes}</td>

                                        <td>

                                            <button
                                                className="btn btn-sm btn-secondary me-2"
                                                onClick={() => togglePasswordVisibility(item.id)}
                                            >
                                                {visiblePasswords[item.id] ? "Hide" : "Show"}
                                            </button>

                                            <button
                                                className="btn btn-sm btn-info me-2"
                                                onClick={() => copyPassword(item.password)}
                                            >
                                                Copy
                                            </button>

                                            <button
                                                className="btn btn-sm btn-warning me-2"
                                                onClick={() => editPassword(item)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="btn btn-sm btn-danger"
                                                onClick={() => deletePassword(item.id)}
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;