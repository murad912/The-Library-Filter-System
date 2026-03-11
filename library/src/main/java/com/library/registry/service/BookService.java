package com.library.registry.service;

import com.library.registry.dto.BookDTO;
import com.library.registry.model.Book;

import java.util.List;
import java.util.Map;
import java.util.Optional;

public interface BookService {

    Book createBook(BookDTO bookDto);
    Book getBookById(Long id);
    List<Book> getAllBooks(String author, String genre);
    void deleteBook(Long id);
    Book updateBook(Long id, BookDTO bookDto);
    Book patchBook(Long id, Map<String, Object> updates);
}