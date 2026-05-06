import React, { useState } from 'react';
import { addBook } from '../services/bookService';

function BookForm() {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    addBook({ title, author }).then(() => {
      setTitle('');
      setAuthor('');
      window.location.reload(); // reload list
    });
  };

  return (
    <div>
      <h3>➕ Add Book</h3>
      <form onSubmit={handleSubmit} className="card card-body">
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input type="text" className="form-control"
                 value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Author</label>
          <input type="text" className="form-control"
                 value={author} onChange={(e) => setAuthor(e.target.value)} required />
        </div>
        <button type="submit" className="btn btn-primary">Save</button>
      </form>
    </div>
  );
}

export default BookForm;
