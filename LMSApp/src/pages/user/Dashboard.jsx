import Navbar from "../../components/Navbar.jsx";
import BookCard from "../../components/BookCard.jsx";
import "./Dashboard.css";
import Footer from "../../components/Footer";
import books from "../../data/books.js";

function Dashboard({searchTerm}) {

    const filteredBooks = books.filter((book)=>book.title.toLowerCase().includes(searchTerm.toLowerCase()) || book.author.toLowerCase().includes(searchTerm.toLowerCase()));

    return  (
        <>
        <section className="home">
            <div className="content">
                <h1>Welcome to The Grand Library</h1>
                <p>Where every shelf guards forgotten stories, every page whispers history, and every reader begins a new adventure.</p>
                <button>Browse Collection</button>
            </div>
        </section>

        <section className="quote-section">
            <h2>Quote of the Day</h2>
            <blockquote>
                “A room without books is like a body without a soul.”
            </blockquote>
            <span>— Marcus Tullius Cicero</span>
        </section>

        <section className="featured-book">
            <img
                src="src/assets/images/thepsychologyofmoney.jpg"
                alt="Featured Book"
            />

            <div>
                <h2>Featured Book</h2>
                <h3>The Psychology of Money</h3>
                <p>
                    Timeless lessons about wealth, happiness,
                    and the psychology behind financial decisions.
                </p>
                <button>Read More</button>
            </div>
        </section>

        <section className="collection">
        <h2>Library Collection</h2>
        <p>Explore timeless classics, inspiring adventures, ad treasured knowledge preserved through generations.</p>
        <div className="book-container">
            {filteredBooks.slice(0,4).map((book) => (
                <BookCard
                    key={book.id}
                    title={book.title}
                    author={book.author}
                    image={book.image}
                />
            ))}
        </div>
        </section>

        <section className="stats">
            <div className="stat-card">
                <h2>12,500+</h2>
                <p>Books</p>
            </div>
            <div className="stat-card">
                <h2>2,500+</h2>
                <p>Readers</p>
            </div>
            <div className="stat-card">
                <h2>850+</h2>
                <p>Borrowed</p>
            </div>
            <div className="stat-card">
                <h2>150+</h2>
                <p>Authors</p>
            </div>            
        </section>
        <Footer />
        </>
    );
}

export default Dashboard;
