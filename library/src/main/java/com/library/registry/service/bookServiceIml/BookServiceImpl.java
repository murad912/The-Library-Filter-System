package com.library.registry.service.bookServiceIml;

import com.library.registry.dto.BookDTO;
import com.library.registry.exception.BookNotFoundException;
import com.library.registry.model.Book;
import com.library.registry.repository.BookRepository;
import com.library.registry.service.BookService;
import org.springframework.stereotype.Service;
import java.lang.reflect.Field;
import org.springframework.util.ReflectionUtils;


import java.util.List;
import java.util.Map;
import java.util.Optional;


@Service
public class BookServiceImpl implements BookService {


    private  final BookRepository bookRepository;

    public BookServiceImpl(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
    }

    @Override
    public Book createBook(BookDTO bookDto) {
        // Map DTO to Entity
        Book book = new Book();
        book.setTitle(bookDto.getTitle());
        book.setAuthor(bookDto.getAuthor());
        book.setGenre(bookDto.getGenre());
        book.setPages(bookDto.getPages());
        book.setPublishYear(bookDto.getPublishYear());

        return bookRepository.save(book);
    }

    @Override
    public Book getBookById(Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> new BookNotFoundException("Book with ID " + id + " not found."));
    }

    @Override
    public List<Book> getAllBooks(String author, String genre) {

        if (author != null && genre != null) {
            return bookRepository.findByAuthorAndGenre(author, genre);
        } else if (author != null) {
            return bookRepository.findByAuthor(author);
        } else if (genre != null) {
            return bookRepository.findByGenre(genre);
        }
        return bookRepository.findAll();
    }


    @Override
    public void deleteBook(Long id) {
        if (!bookRepository.existsById(id)) {
            throw new RuntimeException("Cannot delete: Book not found");
        }
        bookRepository.deleteById(id);
    }

    @Override
    public Book updateBook(Long id, BookDTO bookDto) {
        Book existBook = bookRepository.findById(id)
                .orElseThrow(() -> new BookNotFoundException("Cannot update: Book ID " + id + " not found."));
        // Update fields from DTO
        existBook.setTitle(bookDto.getTitle());
        existBook.setAuthor(bookDto.getAuthor());
        existBook.setGenre(bookDto.getGenre());
        existBook.setPages(bookDto.getPages());
        existBook.setPublishYear(bookDto.getPublishYear());

        return bookRepository.save(existBook);
    }

    @Override
    public Book patchBook(Long id, Map<String, Object> updates) {
        Book existingBook = bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found with id: " + id));

        updates.forEach((key, value) -> {
            // Ensure we don't try to patch the 'id' field
            if (key.equals("id")) return;

            Field field = ReflectionUtils.findField(Book.class, key);
            if (field != null) {
                field.setAccessible(true);
                ReflectionUtils.setField(field, existingBook, value);
            }
        });

        return bookRepository.save(existingBook);
    }


}

