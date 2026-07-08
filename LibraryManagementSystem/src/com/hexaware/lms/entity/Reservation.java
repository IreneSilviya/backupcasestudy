package com.hexaware.lms.entity;

import java.sql.Timestamp;

public class Reservation {

	private int reservationId;
	private int userId;
	private int bookId;
	private Timestamp reservationDate;
	private ReservationStatus status;
	
	public Reservation() {}
	
	public Reservation(int reservationId, int userId, int bookId, Timestamp reservationDate, ReservationStatus status) {
		super();
		this.reservationId = reservationId;
		this.userId = userId;
		this.bookId = bookId;
		this.reservationDate = reservationDate;
		this.status = status;
	}
	public int getReservationId() {
		return reservationId;
	}
	public void setReservationId(int reservationId) {
		this.reservationId = reservationId;
	}
	public int getUserId() {
		return userId;
	}
	public void setUserId(int userId) {
		this.userId = userId;
	}
	public int getBookId() {
		return bookId;
	}
	public void setBookId(int bookId) {
		this.bookId = bookId;
	}
	public Timestamp getReservationDate() {
		return reservationDate;
	}
	public void setReservationDate(Timestamp reservationDate) {
		this.reservationDate = reservationDate;
	}
	public ReservationStatus getStatus() {
		return status;
	}
	public void setStatus(ReservationStatus status) {
		this.status = status;
	}
	@Override
	public String toString() {
		return "Reservation [reservationId=" + reservationId + ", userId=" + userId + ", bookId=" + bookId
				+ ", reservationDate=" + reservationDate + ", status=" + status + "]";
	}
	
	
}
