package com.hexaware.lms.util;

public class DBQueries {

    // Book Queries
    public static final String ADD_BOOK = "INSERT INTO books(title,author,isbn,publisher_name,publication_date,edition,language,number_of_pages,cost,description,available_quantity,category_id) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)";

    public static final String VIEW_ALL_BOOKS = "SELECT * FROM books";

    public static final String SEARCH_BOOK_BY_ID = "SELECT * FROM books WHERE book_id=?";

    public static final String DELETE_BOOK = "DELETE FROM books WHERE book_id=?";

    public static final String UPDATE_BOOK_QUANTITY = "UPDATE books SET available_quantity=? WHERE book_id=?";


    // User Queries
    public static final String ADD_USER = "INSERT INTO users(full_name,email,password,gender,phone_number,address,profile_image,role,created_at) VALUES(?,?,?,?,?,?,?,?,?)";

    public static final String SEARCH_USER_BY_ID = "SELECT * FROM users WHERE user_id=?";

    public static final String VIEW_ALL_USERS = "SELECT * FROM users";


    // Borrow Queries
    public static final String BORROW_BOOK = "INSERT INTO borrow_records(user_id,book_id,borrow_date,due_date,status) VALUES(?,?,?,?,?)";

    public static final String RETURN_BOOK = "UPDATE borrow_records SET return_date=?,fine_amount=?,status=? WHERE borrow_id=?";

    public static final String VIEW_ALL_BORROW_RECORDS = "SELECT * FROM borrow_records";


    // Reservation Queries
    public static final String RESERVE_BOOK = "INSERT INTO reservations(user_id,book_id,reservation_date,status) VALUES(?,?,?,?)";

    public static final String VIEW_ALL_RESERVATIONS = "SELECT * FROM reservations";


    // Category Queries
    public static final String ADD_CATEGORY = "INSERT INTO categories(category_name,description) VALUES(?,?)";

    public static final String VIEW_ALL_CATEGORIES = "SELECT * FROM categories";

}