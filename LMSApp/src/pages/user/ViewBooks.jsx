import Navbar from "../../components/Navbar";
import BookCard from "../../components/BookCard";
import "./ViewBooks.css";
import books from "../../data/books";

function ViewBooks({ searchTerm }) {

    const filteredBooks = books.filter((book)=>book.title.toLowerCase().includes(searchTerm.toLowerCase()) || book.author.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <>
        <section className="books-hero">
        <h1 className="page-title">The Grand Collection</h1>
        <p>Wander through shelves filled with timeless classics, inspiring adventures, and treaures of knowledge.</p>
        </section>
        <section className="books-section">
        <div className="books-container">
            {filteredBooks.map((book) => (
                <BookCard
                    key={book.id}
                    title={book.title}
                    author={book.author}
                    image={book.image}
                />
            ))}
        </div>
        </section>
        </>
    );
}

export default  ViewBooks;
