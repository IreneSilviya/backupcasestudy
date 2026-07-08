package com.hexaware.lms.entity;

import java.sql.Date;

public class BorrowRecord {
	
	private int borrowId;
	private int userId;
	private int bookId;
	private Date borrowDate;
	private Date dueDate;
	private Date returnDate;
	private double fineAmount;
	private BorrowStatus status;
	
	public BorrowRecord() {}
	
	public BorrowRecord(int borrowId, int userId, int bookId, Date borrowDate, Date dueDate, Date returnDate,
			double fineAmount, BorrowStatus status) {
		super();
		this.borrowId = borrowId;
		this.userId = userId;
		this.bookId = bookId;
		this.borrowDate = borrowDate;
		this.dueDate = dueDate;
		this.returnDate = returnDate;
		this.fineAmount = fineAmount;
		this.status = status;
	}
	public int getBorrowId() {
		return borrowId;
	}
	public void setBorrowId(int borrowId) {
		this.borrowId = borrowId;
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
	public Date getBorrowDate() {
		return borrowDate;
	}
	public void setBorrowDate(Date borrowDate) {
		this.borrowDate = borrowDate;
	}
	public Date getDueDate() {
		return dueDate;
	}
	public void setDueDate(Date dueDate) {
		this.dueDate = dueDate;
	}
	public Date getReturnDate() {
		return returnDate;
	}
	public void setReturnDate(Date returnDate) {
		this.returnDate = returnDate;
	}
	public double getFineAmount() {
		return fineAmount;
	}
	public void setFineAmount(double fineAmount) {
		this.fineAmount = fineAmount;
	}
	public BorrowStatus getStatus() {
		return status;
	}
	public void setStatus(BorrowStatus status) {
		this.status = status;
	}
	@Override
	public String toString() {
		return "BorrowRecord [borrowId=" + borrowId + ", userId=" + userId + ", bookId=" + bookId + ", borrowDate="
				+ borrowDate + ", dueDate=" + dueDate + ", returnDate=" + returnDate + ", fineAmount=" + fineAmount
				+ ", status=" + status + "]";
	}
	
	
}
