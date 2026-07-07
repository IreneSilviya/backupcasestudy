import "./BookCard.css";
import { toast } from "react-toastify";

function BookCard({title, author, image}) {
    const handleBorrow = () => {
        toast.success("Book borrowed successfully.")
    }
    return (
        <div className="book-card">
            <img src={image} alt={title} />
            <h3>{title}</h3>
            <p>Author: {author}</p>
            <button onClick={handleBorrow}>Borrow Book</button>
        </div>
    );
}

export default BookCard;