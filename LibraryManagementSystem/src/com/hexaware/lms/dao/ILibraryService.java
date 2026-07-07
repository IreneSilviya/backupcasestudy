package com.hexaware.lms.dao;

import java.util.List;
import com.hexaware.lms.entity.*;

public interface ILibraryService {
	
	//Book.java
	boolean addBook(Book book);
	
	List<Book> viewAllBooks();
	
	Book searchBookById(int bookId);
	
	boolean removeBook(int bookId);
	
	//User.java
	boolean addUser(User user);
	
	User searchUserById(int userId);
	
	List<User> viewAllUsers();
	
	//BorrowRecords
	boolean borrowBook(BorrowRecord borrowRecord);
	
	boolean returnBook(int borrowId, double fineAmount);
	
	List<BorrowRecord> viewAllBorrowRecords();
	
	//Reservations
	boolean reserveBook(Reservation reservation);
	
	List<Reservation> viewAllReservations();
	
	//Category
	boolean addCategory(Category category);
	
	List<Category> viewAllCategories();
}
