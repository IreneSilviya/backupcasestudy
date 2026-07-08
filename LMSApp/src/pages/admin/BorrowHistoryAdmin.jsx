import { useState } from "react";
import "./BorrowHistoryAdmin.css";

function BorrowHistoryAdmin() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const borrowRecords = [
    {
      id: 1,
      user: "Irene Silviya",
      book: "Clean Code",
      borrowDate: "01-Jul-2026",
      dueDate: "15-Jul-2026",
      returnDate: "-",
      status: "Borrowed",
    },
    {
      id: 2,
      user: "John David",
      book: "Spring Boot in Action",
      borrowDate: "10-Jun-2026",
      dueDate: "24-Jun-2026",
      returnDate: "23-Jun-2026",
      status: "Returned",
    },
    {
      id: 3,
      user: "Priya",
      book: "Java Complete Reference",
      borrowDate: "05-Jun-2026",
      dueDate: "19-Jun-2026",
      returnDate: "-",
      status: "Overdue",
    },
    {
      id: 4,
      user: "Arun",
      book: "React Explained",
      borrowDate: "12-Jul-2026",
      dueDate: "26-Jul-2026",
      returnDate: "-",
      status: "Borrowed",
    },
  ];

  const filteredRecords = borrowRecords.filter((record) => {
    const matchesSearch =
        record.user.toLowerCase().includes(search.toLowerCase()) ||
        record.book.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
        statusFilter === "All" || record.status === statusFilter;

    return matchesSearch && matchesStatus;
    });

  return (
    <div className="borrow-container">

      <h2>Borrow History</h2>

      <input
        type="text"
        placeholder="Search by User or Book..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="borrow-search"
      />

      <div className="filter-row">

        <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="status-filter"
        >
            <option>All</option>
            <option>Borrowed</option>
            <option>Returned</option>
            <option>Overdue</option>
        </select>

        <p className="record-count">
            Total Records : <strong>{filteredRecords.length}</strong>
        </p>

        </div>

      <table className="borrow-table">

        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Book</th>
            <th>Borrow Date</th>
            <th>Due Date</th>
            <th>Return Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>

          {filteredRecords.length > 0 ? (
            filteredRecords.map((record) => (
              <tr key={record.id}>
                <td>{record.id}</td>
                <td>{record.user}</td>
                <td>{record.book}</td>
                <td>{record.borrowDate}</td>
                <td>{record.dueDate}</td>
                <td>{record.returnDate}</td>

                <td>
                  <span
                    className={`status ${record.status.toLowerCase()}`}
                  >
                    {record.status}
                  </span>
                </td>

              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="no-data">
                No borrow records found.
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
}

export default BorrowHistoryAdmin;