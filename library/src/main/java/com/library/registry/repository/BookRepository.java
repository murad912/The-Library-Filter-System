package com.library.registry.repository;

import com.library.registry.model.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookRepository extends JpaRepository<Book, Long> {
    List<Book> findByAuthorAndGenre(String author, String genre);

    List<Book> findByAuthor(String author);

    List<Book> findByGenre(String genre);
}
