import { useState } from "react";
import booksData from "../../data/books";
import "./ManageBooks.css";
import { toast } from "react-toastify";

function ManageBooks() {

    const [books, setBooks] = useState(booksData);
    const [search, setSearch] = useState("");
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [category, setCategory] = useState("");
    const [isbn, setIsbn] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    const filteredBooks = books.filter(
        (book) =>
            book.title.toLowerCase().includes(search.toLowerCase()) ||
            book.author.toLowerCase().includes(search.toLowerCase()) ||
            book.category.toLowerCase().includes(search.toLowerCase())
        );

    const handleAddBook = () => {

        if (!title || !author || !category || !isbn) {
            toast.error("Please fill all fields!");
            return;
        }

        const newBook = {
            id: books.length + 1,
            title,
            author,
            category,
            isbn
        };

        setBooks([...books, newBook]);

        setTitle("");
        setAuthor("");
        setCategory("");
        setIsbn("");

        toast.success("Book added successfully!");
    };

    const handleUpdateBook = () => {

        if (!title || !author || !category || !isbn) {
            toast.error("Please fill all fields!");
            return;
        }

        const updatedBooks = books.map((book) =>
            book.id === editId
                ? {
                    ...book,
                    title,
                    author,
                    category,
                    isbn,
                }
                : book
        );

        setBooks(updatedBooks);

        toast.success("Book updated successfully!");

        setTitle("");
        setAuthor("");
        setCategory("");
        setIsbn("");

        setEditId(null);
        setIsEditing(false);
    };

    const handleDeleteBook = (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this book?"
        );

        if (!confirmDelete) return;

        const updatedBooks = books.filter((book) => book.id !== id);

        setBooks(updatedBooks);

        toast.success("Book deleted successfully!");
    };

    const handleEdit = (book) => {
        setTitle(book.title);
        setAuthor(book.author);
        setCategory(book.category);
        setIsbn(book.isbn);

        setEditId(book.id);
        setIsEditing(true);
    };
    

    return (
        <div className="manage-books">

            <h2>Manage Books</h2>

            <div className="add-book-form">

                <input
                    type="text"
                    placeholder="Book Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Author"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="ISBN"
                    value={isbn}
                    onChange={(e) => setIsbn(e.target.value)}
                />

                <button
                    onClick={isEditing ? handleUpdateBook : handleAddBook}
                >
                    {isEditing ? "Update Book" : "Add Book"}
                </button>

            </div>

            <input
                type="text"
                placeholder="Search books..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <table className="books-table">

                <thead>

                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Category</th>
                        <th>Actions</th>
                    </tr>

                </thead>

                <tbody>

                    {filteredBooks.map((book) => (

                        <tr key={book.id}>

                            <td>{book.id}</td>
                            <td>{book.title}</td>
                            <td>{book.author}</td>
                            <td>{book.category}</td>

                            <td>

                                <button onClick={() => handleEdit(book)}>Edit</button>

                                <button onClick={() => handleDeleteBook(book.id)}>Delete</button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default ManageBooks;