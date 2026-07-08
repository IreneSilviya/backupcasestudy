import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getBookById } from "../../services/BookService";
import "./BookDetails.css";

function BookDetails() {

    const { id } = useParams();

    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        loadBook();
    }, []);

    const loadBook = async () => {

        try {

            const response = await getBookById(id);

            setBook(response.data);
            console.log("Books:", response.data);

        } catch (err) {

            console.error(err);
            setError("Unable to load book details.");

        } finally {

            setLoading(false);

        }

    };

    if (loading) {
        return <h2 className="loading">Loading book...</h2>;
    }

    if (error) {
        return <h2 className="error">{error}</h2>;
    }

    return (

        <div className="book-details">

            <div className="details-card">

                <img
                    src={book.imageUrl || "https://via.placeholder.com/250x350?text=Book"}
                    alt={book.title}
                />

                <div className="details-content">

                    <h1>{book.title}</h1>

                    <h3>{book.author}</h3>

                    <p><strong>ISBN:</strong> {book.isbn}</p>

                    <p><strong>Publisher:</strong> {book.publisherName}</p>

                    <p><strong>Publication Date:</strong> {book.publicationDate}</p>

                    <p><strong>Edition:</strong> {book.edition}</p>

                    <p><strong>Language:</strong> {book.language}</p>

                    <p><strong>Pages:</strong> {book.numberOfPages}</p>

                    <p><strong>Category:</strong> {book.category?.categoryName}</p>

                    <p>{JSON.stringify(book)}</p>

                    <p><strong>Cost:</strong> ₹{book.cost}</p>

                    <p className="description">
                        {book.description}
                    </p>

                </div>

            </div>

        </div>

    );

}

export default BookDetails;