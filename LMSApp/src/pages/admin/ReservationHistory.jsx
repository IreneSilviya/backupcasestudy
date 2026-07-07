import { useState } from "react";
import { toast } from "react-toastify";
import "./ReservationHistory.css";

function ReservationHistory() {

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [reservations, setReservations] = useState([
    {
      id: 1,
      user: "Irene Silviya",
      book: "Clean Code",
      reserveDate: "02-Jul-2026",
      status: "Pending",
    },
    {
      id: 2,
      user: "John David",
      book: "React Explained",
      reserveDate: "10-Jul-2026",
      status: "Approved",
    },
    {
      id: 3,
      user: "Priya",
      book: "Spring Boot in Action",
      reserveDate: "12-Jul-2026",
      status: "Cancelled",
    },
    {
      id: 4,
      user: "Arun",
      book: "Java Complete Reference",
      reserveDate: "18-Jul-2026",
      status: "Pending",
    },
  ]);

  const filteredReservations = reservations.filter((reservation) => {

    const matchesSearch =
        reservation.user.toLowerCase().includes(search.toLowerCase()) ||
        reservation.book.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
        statusFilter === "All" || reservation.status === statusFilter;

    return matchesSearch && matchesStatus;

    });

  const cancelReservation = (id) => {

    if (window.confirm("Cancel this reservation?")) {

      setReservations(
        reservations.map((reservation) =>
          reservation.id === id
            ? { ...reservation, status: "Cancelled" }
            : reservation
        )
      );

      toast.success("Reservation cancelled successfully!");
    }
  };

  return (
    <div className="reservation-container">

        <div className="title-row">

      <h2>Reservation History</h2>

      <div className="summary-cards">

        <div className="summary-card">
            <h3>{reservations.length}</h3>
            <p>Total</p>
        </div>

        <div className="summary-card">
            <h3>{reservations.filter(r => r.status === "Pending").length}</h3>
            <p>Pending</p>
        </div>

        <div className="summary-card">
            <h3>{reservations.filter(r => r.status === "Approved").length}</h3>
            <p>Approved</p>
        </div>

        <div className="summary-card">
            <h3>{reservations.filter(r => r.status === "Cancelled").length}</h3>
            <p>Cancelled</p>
        </div>
        </div>

        </div>

      <input
        type="text"
        placeholder="Search by User or Book..."
        className="reservation-search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="filter-row">

        <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="status-filter"
        >
            <option>All</option>
            <option>Pending</option>
            <option>Approved</option>
            <option>Cancelled</option>
        </select>

        <p className="record-count">
            Records : <strong>{filteredReservations.length}</strong>
        </p>

        </div>

      <table className="reservation-table">

        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Book</th>
            <th>Reservation Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {filteredReservations.length > 0 ? (
            filteredReservations.map((reservation) => (

              <tr key={reservation.id}>

                <td>{reservation.id}</td>
                <td>{reservation.user}</td>
                <td>{reservation.book}</td>
                <td>{reservation.reserveDate}</td>

                <td>
                  <span className={`status ${reservation.status.toLowerCase()}`}>
                    {reservation.status}
                  </span>
                </td>

                <td>

                  {reservation.status !== "Cancelled" ? (

                    <button
                      className="cancel-btn"
                      onClick={() => cancelReservation(reservation.id)}
                    >
                      Cancel
                    </button>

                  ) : (
                    "-"
                  )}

                </td>

              </tr>

            ))
          ) : (
            <tr>
              <td colSpan="6" className="no-data">
                No reservations found.
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
}

export default ReservationHistory;