import axios from 'axios';

const API_URL = 'http://34.45.58.51:9090/api/books';

export const getBooks = () => axios.get(API_URL);
export const addBook = (book) => axios.post(API_URL, book);
export const deleteBook = (id) => axios.delete(`${API_URL}/${id}`);
export const updateBook = (id, book) => axios.put(`${API_URL}/${id}`, book);
