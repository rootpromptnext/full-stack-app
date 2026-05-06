import React from 'react';
import BookList from './components/BookList';
import BookForm from './components/BookForm';

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Header */}
      <nav className="navbar navbar-dark bg-dark">
        <div className="container-fluid d-flex justify-content-center align-items-center">
          <img
            src="/logo.png"
            alt="RootPromptNext Logo"
            height="30"
            className="me-2"
          />
          <span className="navbar-brand mb-0 h1">
            Full Stack App | SpringBoot + React
          </span>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mt-4 flex-grow-1">
        <div className="row">
          <div className="col-md-6">
            <BookForm />
          </div>
          <div className="col-md-6">
            <BookList />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-light text-center text-lg-start mt-auto border-top">
        <div className="text-center p-3">
          © 2026 RootPromptNext |{' '}
          <a href="https://learning.rootpromptnext.com">RootPromptNext.Com</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
