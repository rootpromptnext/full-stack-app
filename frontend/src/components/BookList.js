import React, { useEffect, useState } from 'react';
import { getBooks, deleteBook, updateBook } from '../services/bookService';

function BookList() {
  const [books, setBooks] = useState([]);
  const [editing, setEditing] = useState(null);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = () => {
    getBooks().then(res => setBooks(res.data));
  };

  const handleDelete = (id) => {
    deleteBook(id).then(() => loadBooks());
  };

  const startEdit = (book) => {
    setEditing(book.id);
    setTitle(book.title);
    setAuthor(book.author);
  };

  const handleUpdate = (id) => {
    updateBook(id, { title, author }).then(() => {
      setEditing(null);
      setTitle('');
      setAuthor('');
      loadBooks();
    });
  };

  return (
    <div>
      <h3>📖 Book List</h3>
      <ul className="list-group">
        {books.map(book => (
          <li key={book.id} className="list-group-item">
            {editing === book.id ? (
              <div className="d-flex">
                <input className="form-control me-2" value={title} onChange={(e) => setTitle(e.target.value)} />
                <input className="form-control me-2" value={author} onChange={(e) => setAuthor(e.target.value)} />
                <button className="btn btn-success btn-sm me-2" onClick={() => handleUpdate(book.id)}>Save</button>
                <button className="btn btn-secondary btn-sm" onClick={() => setEditing(null)}>Cancel</button>
              </div>
            ) : (
              <div className="d-flex justify-content-between align-items-center">
                <span>{book.title} — {book.author}</span>
                <div>
                  <button className="btn btn-sm btn-primary me-2" onClick={() => startEdit(book)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(book.id)}>Delete</button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BookList;
