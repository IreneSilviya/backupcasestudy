package com.hexaware.lms.service.impl;

import org.slf4j.LoggerFactory;
import org.slf4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hexaware.lms.entity.*;
import com.hexaware.lms.exception.*;
import com.hexaware.lms.repository.*;
import com.hexaware.lms.service.ILibraryService;
import java.util.List;

@Service
public class LibraryServiceImpl implements ILibraryService {
	
	private static final Logger logger = LoggerFactory.getLogger(LibraryServiceImpl.class);

    @Autowired
    private BookRepository bookRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BorrowRecordRepository borrowRecordRepository;

    @Autowired
    private ReservationRepository reservationRepository;
    
    @Autowired
    private CategoryRepository categoryRepository;
    
    @Override
    public Book addBook(Book book) {
    	logger.info("Adding book : {}",book.getTitle());
        return bookRepository.save(book);
    }

    @Override
    public Book updateBook(Book book) {
        return bookRepository.save(book);
    }

    @Override
    public void deleteBook(int bookId) {
    	logger.info("Deleting book...");
    	logger.error("Book not found with id{}", bookId);
        bookRepository.deleteById(bookId);
    }

    @Override
    public Book viewBookById(int bookId) {
        return bookRepository.findById(bookId)
                .orElseThrow(() ->
                        new BookNotFoundException("Book with ID " + bookId + " not found"));
    }

    @Override
    public List<Book> viewAllBooks() {
    	logger.info("Fetching all books.");
        return bookRepository.findAll();
    }

	@Override
	public User addUser(User user) {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public User viewUserById(int userId) {
	    return userRepository.findById(userId)
	            .orElseThrow(() ->
	                    new UserNotFoundException("User with ID " + userId + " not found"));
	}

	@Override
	public BorrowRecord borrowBook(BorrowRecord borrowRecord) {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public BorrowRecord returnBook(int borrowId) {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public Reservation reserveBook(Reservation reservation) {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public Category addCategory(Category category) {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public Category updateCategory(Category category) {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public void deleteCategory(int categoryId) {
		// TODO Auto-generated method stub
		
	}

	@Override
	public Category viewCategoryById(int categoryId) {
	    return categoryRepository.findById(categoryId)
	            .orElseThrow(() ->
	                    new CategoryNotFoundException(
	                            "Category with ID " + categoryId + " not found"));
	}

	@Override
	public List<Category> viewAllCategories() {
		// TODO Auto-generated method stub
		return null;
	}

}