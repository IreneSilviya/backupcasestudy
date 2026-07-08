import { useState } from "react";
import { toast } from "react-toastify";
import "./ManageUsers.css";

function ManageUsers() {

    const [users, setUsers] = useState([
        {
            id: 1,
            name: "Irene Silviya",
            email: "irene@gmail.com",
            role: "User",
            status: "Active"
        },
        {
            id: 2,
            name: "Admin",
            email: "admin@library.com",
            role: "Admin",
            status: "Active"
        },
        {
            id: 3,
            name: "Justin",
            email: "justin@gmail.com",
            role: "User",
            status: "Inactive"
        }
    ]);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("User");
    const [status, setStatus] = useState("Active");

    const [search, setSearch] = useState("");

    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    const filteredUsers = users.filter(
        (user) =>
            user.name.toLowerCase().includes(search.toLowerCase()) ||
            user.email.toLowerCase().includes(search.toLowerCase()) ||
            user.role.toLowerCase().includes(search.toLowerCase()) ||
            user.status.toLowerCase().includes(search.toLowerCase())
    );

    const handleAddUser = () => {

            if (!name || !email) {
                toast.error("Please fill all fields!");
                return;
            }

            const newUser = {
                id: users.length + 1,
                name,
                email,
                role,
                status
            };

            setUsers([...users, newUser]);

            toast.success("User added successfully!");

            setName("");
            setEmail("");
            setRole("User");
            setStatus("Active");
        };

        const handleEditUser = (user) => {

            setName(user.name);
            setEmail(user.email);
            setRole(user.role);
            setStatus(user.status);

            setEditId(user.id);
            setIsEditing(true);
        };

        const handleUpdateUser = () => {

    if (!name || !email) {
        toast.error("Please fill all fields!");
        return;
    }

    const updatedUsers = users.map((user) =>
            user.id === editId
                ? {
                    ...user,
                    name,
                    email,
                    role,
                    status
                }
                : user
        );

        setUsers(updatedUsers);

        toast.success("User updated successfully!");

        setName("");
        setEmail("");
        setRole("User");
        setStatus("Active");

        setEditId(null);
        setIsEditing(false);
    };

    const handleDeleteUser = (id) => {

        if (!window.confirm("Delete this user?")) return;

        setUsers(users.filter((user) => user.id !== id));

        toast.success("User deleted successfully!");
    };

    return (
        
        <div className="user-form">

            <input
                type="text"
                placeholder="Search users..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
            >
                <option>User</option>
                <option>Admin</option>
            </select>

            <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
            >
                <option>Active</option>
                <option>Inactive</option>
            </select>

            <button
                onClick={isEditing ? handleUpdateUser : handleAddUser}
            >
                {isEditing ? "Update User" : "Add User"}
            </button>

            <table className="users-table">

    <thead>

        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Actions</th>
        </tr>

    </thead>

    <tbody>

        {filteredUsers.map((user) => (

            <tr key={user.id}>

                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{user.status}</td>

                <td>

                    <button
                        onClick={() => handleEditUser(user)}
                    >
                        Edit
                    </button>

                    <button
                        onClick={() => handleDeleteUser(user.id)}
                    >
                        Delete
                    </button>

                </td>

            </tr>

        ))}

    </tbody>

</table>

        </div>
    );
}

export default ManageUsers;