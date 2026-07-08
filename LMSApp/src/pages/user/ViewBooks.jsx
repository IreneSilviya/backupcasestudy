import { useEffect, useState } from "react";
import { getAllBooks } from "../../services/bookService";
import "./ViewBooks.css";
import { useNavigate } from "react-router-dom";


function ViewBooks() {

    const [books, setBooks] = useState([]);
    const navigate = useNavigate();

    const loadBooks = async () => {

        try {

            const response = await getAllBooks();

            console.log("Books:", response.data);

            setBooks(response.data);


        } catch(error) {

            console.error(error);

        }

    };


    useEffect(() => {

        loadBooks();

    }, []);



    return (

        <div className="books-page">

            <h1>Library Books</h1>


            <div className="book-grid">


                {books.map((book)=>(


                    <div className="book-card" key={book.bookId}>

                        <h2>{book.title}</h2>

                        <p><strong>Author:</strong> {book.author}</p>

                        <p><strong>Category:</strong> {book.category?.categoryName}</p>

                        <p><strong>Available:</strong> {book.availableQuantity}</p>

                        <div className="book-buttons">

                            <button
                                className="details-btn"
                                onClick={() => navigate(`/books/${book.bookId}`)}
                            >
                                View Details
                            </button>

                            <button
                                className="borrow-btn"
                            >
                                Borrow
                            </button>

                        </div>

                    </div>

                ))}


            </div>


        </div>

    );

}


export default ViewBooks;