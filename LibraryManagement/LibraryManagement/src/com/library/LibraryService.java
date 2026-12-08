package com.library;

public interface LibraryService {

	void createBook(Book book);
	void updateBook(int bookId, String bookName, String author, double price, int year);
	void deleteBook(int bookId);
	void FindBookById(int bookId);
	void FindAllBooks();
}
