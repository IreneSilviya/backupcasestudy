import Navbar from "../../components/Navbar";
import "./Reservations.css";
import { toast } from "react-toastify";

function Reservations() {
  const reservations = [
    {
      id: 1,
      title: "The Psychology of Money",
      date: "02 July 2026",
      status: "Reserved"
    },
    {
      id: 2,
      title: "Atomic Habits",
      date: "30 June 2026",
      status: "Ready for Pickup"
    },
    {
      id: 3,
      title: "The Alchemist",
      date: "28 June 2026",
      status: "Borrowed"
    }
  ];

  return (
    <>

      <section className="reservation-page">

        <h1>My Reservations</h1>

        <p className="reservation-subtitle">
          Every reserved book is a promise of a new journey.
        </p>

        <div className="reservation-container">

          {reservations.map((book) => (
            <div className="reservation-card" key={book.id}>

              <h2>{book.title}</h2>

              <p><strong>Reserved On:</strong> {book.date}</p>

              <p><strong>Status:</strong> {book.status}</p>

              <button>Cancel Reservation</button>

            </div>
          ))}

        </div>

      </section>

    </>
  );
}

export default Reservations;