import { useState } from "react";
import { toast } from "react-toastify";
import "./ManageCategories.css";

function ManageCategories() {

    const [categories, setCategories] = useState([
        { id: 1, name: "Programming" },
        { id: 2, name: "Science" },
        { id: 3, name: "History" },
        { id: 4, name: "Fiction" },
        { id: 5, name: "Biography" }
    ]);

    const [category, setCategory] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    const handleAddCategory = () => {

        if (!category) {
            toast.error("Please enter a category.");
            return;
        }

        const newCategory = {
            id: categories.length + 1,
            name: category
        };

        setCategories([...categories, newCategory]);

        toast.success("Category added successfully!");

        setCategory("");
    };

    const handleEditCategory = (cat) => {
        setCategory(cat.name);
        setEditId(cat.id);
        setIsEditing(true);
    };

    const handleUpdateCategory = () => {

    if (!category) {
        toast.error("Please enter a category.");
        return;
    }

    const updatedCategories = categories.map((cat) =>
            cat.id === editId
                ? { ...cat, name: category }
                : cat
        );

        setCategories(updatedCategories);

        toast.success("Category updated successfully!");

        setCategory("");
        setEditId(null);
        setIsEditing(false);
    };

    const handleDeleteCategory = (id) => {

        if (!window.confirm("Delete this category?")) return;

        setCategories(categories.filter((cat) => cat.id !== id));

        toast.success("Category deleted successfully!");
    };

    return (
        <div className="manage-categories">

            <h2>Manage Categories</h2>

            <input
                type="text"
                placeholder="Category Name"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            />

            <button onClick={isEditing ? handleUpdateCategory : handleAddCategory}>
                {isEditing ? "Update Category" : "Add Category"}
            </button>

            <table>

                <thead>
                    <tr>
                        <th>#</th>
                        <th>Category</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {categories.map((cat) => (

                        <tr key={cat.id}>

                            <td>{cat.id}</td>

                            <td>{cat.name}</td>

                            <td>
                                <button onClick={() => handleEditCategory(cat)}>Edit</button>
                                <button onClick={() => handleDeleteCategory(cat.id)}>Delete</button>
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default ManageCategories;