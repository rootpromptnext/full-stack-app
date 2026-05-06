package com.example.fullstackapp.repository;

import com.example.fullstackapp.model.Book;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BookRepository extends JpaRepository<Book, Long> {
}
