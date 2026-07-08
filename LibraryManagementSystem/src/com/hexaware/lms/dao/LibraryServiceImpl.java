package com.hexaware.lms.dao;


import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.List;

import com.hexaware.lms.entity.*;
import com.hexaware.lms.util.*;

public class LibraryServiceImpl implements ILibraryService {
	
	private Connection con;
	public LibraryServiceImpl() {
		try {
			con = DBConnUtil.getConnection();
		}
		catch(Exception e) {
			e.printStackTrace();
		}
	}

	@Override
	public boolean addBook(Book book) {
		try {
			PreparedStatement pstmt = con.prepareStatement(DBQueries.ADD_BOOK);
			
			pstmt.setString(1, book.getTitle());
			pstmt.setString(2, book.getAuthor());
			pstmt.setString(3, book.getIsbn());
			pstmt.setString(4, book.getPublisherName());
	        pstmt.setDate(5, book.getPublicationDate());
	        pstmt.setString(6, book.getEdition());
	        pstmt.setString(7, book.getLanguage());
	        pstmt.setInt(8, book.getNumberOfPages());
	        pstmt.setDouble(9, book.getCost());
	        pstmt.setString(10, book.getDescription());
	        pstmt.setInt(11, book.getAvailableQuantity());
	        pstmt.setInt(12, book.getCategoryId());
	        
	        return pstmt.executeUpdate() > 0;
		}
		catch(Exception e) {
			e.printStackTrace();
		}
		return false;
	}

	@Override
	public List<Book> viewAllBooks() {
		List<Book> books = new ArrayList<>();
		try {

	        PreparedStatement pstmt = con.prepareStatement(DBQueries.VIEW_ALL_BOOKS);

	        ResultSet rs = pstmt.executeQuery();

	        while(rs.next()) {

	            Book book = new Book();

	            book.setBookId(rs.getInt("book_id"));
	            book.setTitle(rs.getString("title"));
	            book.setAuthor(rs.getString("author"));
	            book.setIsbn(rs.getString("isbn"));
	            book.setPublisherName(rs.getString("publisher_name"));
	            book.setPublicationDate(rs.getDate("publication_date"));
	            book.setEdition(rs.getString("edition"));
	            book.setLanguage(rs.getString("language"));
	            book.setNumberOfPages(rs.getInt("number_of_pages"));
	            book.setCost(rs.getDouble("cost"));
	            book.setDescription(rs.getString("description"));
	            book.setAvailableQuantity(rs.getInt("available_quantity"));
	            book.setCategoryId(rs.getInt("category_id"));
	            books.add(book);
	        }

	    }
	    catch(Exception e) {
	        e.printStackTrace();
	    }
		return books;
	}

	@Override
	public Book searchBookById(int bookId) {
		 try {

		        PreparedStatement pstmt = con.prepareStatement(DBQueries.SEARCH_BOOK_BY_ID);

		        pstmt.setInt(1, bookId);

		        ResultSet rs = pstmt.executeQuery();

		        if(rs.next()) {

		            Book book = new Book();

		            book.setBookId(rs.getInt("book_id"));
		            book.setTitle(rs.getString("title"));
		            book.setAuthor(rs.getString("author"));
		            book.setIsbn(rs.getString("isbn"));
		            book.setPublisherName(rs.getString("publisher_name"));
		            book.setPublicationDate(rs.getDate("publication_date"));
		            book.setEdition(rs.getString("edition"));
		            book.setLanguage(rs.getString("language"));
		            book.setNumberOfPages(rs.getInt("number_of_pages"));
		            book.setCost(rs.getDouble("cost"));
		            book.setDescription(rs.getString("description"));
		            book.setAvailableQuantity(rs.getInt("available_quantity"));
		            book.setCategoryId(rs.getInt("category_id"));

		            return book;
		        }

		    }
		    catch(Exception e) {
		        e.printStackTrace();
		    }
		return null;
	}

	@Override
	public boolean removeBook(int bookId) {
		try {

	        PreparedStatement pstmt = con.prepareStatement(DBQueries.DELETE_BOOK);

	        pstmt.setInt(1, bookId);

	        return pstmt.executeUpdate() > 0;

	    }
	    catch(Exception e) {
	        e.printStackTrace();
	    }
		return false;
	}

	@Override
	public boolean addUser(User user) {
		try {

	        PreparedStatement pstmt = con.prepareStatement(DBQueries.ADD_USER);

	        pstmt.setString(1, user.getFullName());
	        pstmt.setString(2, user.getEmail());
	        pstmt.setString(3, user.getPassword());
	        pstmt.setString(4, user.getGender());
	        pstmt.setString(5, user.getPhoneNumber());
	        pstmt.setString(6, user.getAddress());
	        pstmt.setString(7, user.getProfileImage());
	        pstmt.setString(8, user.getRole().name());
	        pstmt.setTimestamp(9, user.getCreatedAt());

	        return pstmt.executeUpdate() > 0;

	    }
	    catch(Exception e) {
	        e.printStackTrace();
	    }
		return false;
	}

	@Override
	public User searchUserById(int userId) {
		try {

	        PreparedStatement pstmt = con.prepareStatement(DBQueries.SEARCH_USER_BY_ID);

	        pstmt.setInt(1, userId);

	        ResultSet rs = pstmt.executeQuery();

	        if(rs.next()) {

	            User user = new User();

	            user.setUserId(rs.getInt("user_id"));
	            user.setFullName(rs.getString("full_name"));
	            user.setEmail(rs.getString("email"));
	            user.setPassword(rs.getString("password"));
	            user.setGender(rs.getString("gender"));
	            user.setPhoneNumber(rs.getString("phone_number"));
	            user.setAddress(rs.getString("address"));
	            user.setProfileImage(rs.getString("profile_image"));
	            user.setRole(Role.valueOf(rs.getString("role")));
	            user.setCreatedAt(rs.getTimestamp("created_at"));

	            return user;
	        }

	    }
	    catch(Exception e) {
	        e.printStackTrace();
	    }
		return null;
	}

	@Override
	public List<User> viewAllUsers() {

	    List<User> users = new ArrayList<>();

	    try {

	        PreparedStatement pstmt = con.prepareStatement(DBQueries.VIEW_ALL_USERS);

	        ResultSet rs = pstmt.executeQuery();

	        while(rs.next()) {

	            User user = new User();

	            user.setUserId(rs.getInt("user_id"));
	            user.setFullName(rs.getString("full_name"));
	            user.setEmail(rs.getString("email"));
	            user.setPassword(rs.getString("password"));
	            user.setGender(rs.getString("gender"));
	            user.setPhoneNumber(rs.getString("phone_number"));
	            user.setAddress(rs.getString("address"));
	            user.setProfileImage(rs.getString("profile_image"));
	            user.setRole(Role.valueOf(rs.getString("role")));
	            user.setCreatedAt(rs.getTimestamp("created_at"));

	            users.add(user);
	        }

	    }
	    catch(Exception e) {
	        e.printStackTrace();
	    }

	    return users;
	}

	@Override
	public boolean borrowBook(BorrowRecord borrowRecord) {

	    try {

	        PreparedStatement pstmt = con.prepareStatement(DBQueries.BORROW_BOOK);

	        pstmt.setInt(1, borrowRecord.getUserId());
	        pstmt.setInt(2, borrowRecord.getBookId());
	        pstmt.setDate(3, borrowRecord.getBorrowDate());
	        pstmt.setDate(4, borrowRecord.getDueDate());
	        pstmt.setString(5,borrowRecord.getStatus().name());

	        return pstmt.executeUpdate() > 0;

	    }
	    catch(Exception e) {
	        e.printStackTrace();
	    }

	    return false;
	}

	@Override
	public boolean returnBook(int borrowId, double fineAmount) {

	    try {

	        PreparedStatement pstmt = con.prepareStatement(DBQueries.RETURN_BOOK);

	        pstmt.setDate(1, new java.sql.Date(System.currentTimeMillis()));
	        pstmt.setDouble(2, fineAmount);
	        pstmt.setString(3, BorrowStatus.RETURNED.name());
	        pstmt.setInt(4, borrowId);

	        return pstmt.executeUpdate() > 0;

	    }
	    catch(Exception e) {
	        e.printStackTrace();
	    }

	    return false;
	}

	@Override
	public List<BorrowRecord> viewAllBorrowRecords() {

	    List<BorrowRecord> records = new ArrayList<>();

	    try {

	        PreparedStatement pstmt = con.prepareStatement(DBQueries.VIEW_ALL_BORROW_RECORDS);

	        ResultSet rs = pstmt.executeQuery();

	        while(rs.next()) {

	            BorrowRecord record = new BorrowRecord();

	            record.setBorrowId(rs.getInt("borrow_id"));
	            record.setUserId(rs.getInt("user_id"));
	            record.setBookId(rs.getInt("book_id"));
	            record.setBorrowDate(rs.getDate("borrow_date"));
	            record.setDueDate(rs.getDate("due_date"));
	            record.setReturnDate(rs.getDate("return_date"));
	            record.setFineAmount(rs.getDouble("fine_amount"));
	            record.setStatus(BorrowStatus.valueOf( rs.getString("status")));

	            records.add(record);
	        }

	    }
	    catch(Exception e) {
	        e.printStackTrace();
	    }

	    return records;
	}

	@Override
	public boolean reserveBook(Reservation reservation) {

	    try {

	        PreparedStatement pstmt = con.prepareStatement(DBQueries.RESERVE_BOOK);

	        pstmt.setInt(1, reservation.getUserId());
	        pstmt.setInt(2, reservation.getBookId());
	        pstmt.setTimestamp(3, reservation.getReservationDate());
	        pstmt.setString(4, reservation.getStatus().name());

	        return pstmt.executeUpdate() > 0;
	    }
	    catch(Exception e) {
	        e.printStackTrace();
	    }

	    return false;
	}

	@Override
	public List<Reservation> viewAllReservations() {

	    List<Reservation> reservations = new ArrayList<>();

	    try {

	        PreparedStatement pstmt = con.prepareStatement(DBQueries.VIEW_ALL_RESERVATIONS);

	        ResultSet rs = pstmt.executeQuery();

	        while(rs.next()) {

	            Reservation reservation = new Reservation();

	            reservation.setReservationId(rs.getInt("reservation_id"));
	            reservation.setUserId(rs.getInt("user_id"));
	            reservation.setBookId(rs.getInt("book_id"));
	            reservation.setReservationDate(rs.getTimestamp("reservation_date"));
	            reservation.setStatus(ReservationStatus.valueOf(rs.getString("status")));

	            reservations.add(reservation);
	        }

	    }
	    catch(Exception e) {
	        e.printStackTrace();
	    }

	    return reservations;
	}

	@Override
	public boolean addCategory(Category category) {

	    try {

	        PreparedStatement pstmt = con.prepareStatement(DBQueries.ADD_CATEGORY);

	        pstmt.setString(1, category.getCategoryName());
	        pstmt.setString(2, category.getDescription());

	        return pstmt.executeUpdate() > 0;
	    }
	    catch(Exception e) {
	        e.printStackTrace();
	    }

	    return false;
	}

	@Override
	public List<Category> viewAllCategories() {

	    List<Category> categories = new ArrayList<>();

	    try {

	        PreparedStatement pstmt = con.prepareStatement(DBQueries.VIEW_ALL_CATEGORIES);

	        ResultSet rs = pstmt.executeQuery();

	        while(rs.next()) {

	            Category category = new Category();

	            category.setCategoryId(rs.getInt("category_id"));
	            category.setCategoryName(rs.getString("category_name"));
	            category.setDescription(rs.getString("description"));

	            categories.add(category);
	        }

	    }
	    catch(Exception e) {
	        e.printStackTrace();
	    }

	    return categories;
	}
	
}