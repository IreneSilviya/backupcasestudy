package com.hexaware.lms.entity;

import java.sql.Date;

public class Book {
	private int bookId;
	private String title;
	private String author;
	private String isbn;
	private String publisherName;
	private Date publicationDate;
	private String edition;
	private String language;
	private int numberOfPages;
	private double cost;
	private String description;
	private int availableQuantity;
	private int categoryId;

	public Book() {}

	public Book(int bookId, String title, String author, String isbn, String publisherName, Date publicationDate,
			String edition, String language, int numberOfPages, double cost, String description, int availableQuantity,
			int categoryId) {
		super();
		this.bookId = bookId;
		this.title = title;
		this.author = author;
		this.isbn = isbn;
		this.publisherName = publisherName;
		this.publicationDate = publicationDate;
		this.edition = edition;
		this.language = language;
		this.numberOfPages = numberOfPages;
		this.cost = cost;
		this.description = description;
		this.availableQuantity = availableQuantity;
		this.categoryId = categoryId;
	}

	public int getBookId() {
		return bookId;
	}

	public void setBookId(int bookId) {
		this.bookId = bookId;
	}

	public String getTitle() {
		return title;
	}

	public void setTitle(String title) {
		this.title = title;
	}

	public String getAuthor() {
		return author;
	}

	public void setAuthor(String author) {
		this.author = author;
	}

	public String getIsbn() {
		return isbn;
	}

	public void setIsbn(String isbn) {
		this.isbn = isbn;
	}

	public String getPublisherName() {
		return publisherName;
	}

	public void setPublisherName(String publisherName) {
		this.publisherName = publisherName;
	}

	public Date getPublicationDate() {
		return publicationDate;
	}

	public void setPublicationDate(Date publicationDate) {
		this.publicationDate = publicationDate;
	}

	public String getEdition() {
		return edition;
	}

	public void setEdition(String edition) {
		this.edition = edition;
	}

	public String getLanguage() {
		return language;
	}

	public void setLanguage(String language) {
		this.language = language;
	}

	public int getNumberOfPages() {
		return numberOfPages;
	}

	public void setNumberOfPages(int numberOfPages) {
		this.numberOfPages = numberOfPages;
	}

	public double getCost() {
		return cost;
	}

	public void setCost(double cost) {
		this.cost = cost;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public int getAvailableQuantity() {
		return availableQuantity;
	}

	public void setAvailableQuantity(int availableQuantity) {
		this.availableQuantity = availableQuantity;
	}

	public int getCategoryId() {
		return categoryId;
	}

	public void setCategoryId(int categoryId) {
		this.categoryId = categoryId;
	}

	@Override
	public String toString() {
		return "Book [bookId=" + bookId + ", title=" + title + ", author=" + author + ", isbn=" + isbn
				+ ", publisherName=" + publisherName + ", publicationDate=" + publicationDate + ", edition=" + edition
				+ ", language=" + language + ", numberOfPages=" + numberOfPages + ", cost=" + cost + ", description="
				+ description + ", availableQuantity=" + availableQuantity + ", categoryId=" + categoryId + "]";
	}

		
}