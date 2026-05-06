package com.example.niceapp.service;

import com.example.niceapp.model.Book;
import com.example.niceapp.repository.BookRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookService {
    private final BookRepository repo;

    public BookService(BookRepository repo) {
        this.repo = repo;
    }

    public List<Book> getAll() { return repo.findAll(); }
    public Book save(Book book) { return repo.save(book); }
    public void delete(Long id) { repo.deleteById(id); }
}
