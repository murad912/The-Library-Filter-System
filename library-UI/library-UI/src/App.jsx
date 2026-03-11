import { useState } from "react";
import reactLogo from "./assets/react.svg";
import { Routes, Route } from 'react-router-dom';
// import "./App.css";
// import BookListComponent from "./components/BookListComponent"; 
import BookSubmissionComponent from "./components/BookSubmissionComponent";
import BookGalleryComponent from './components/BookGalleryComponent';

function App() {
  return (

   <>
   <nav className="navbar navbar-dark bg-dark mb-4">
      <div className="container">
        <a className="navbar-brand" href="/">Library Registry</a>
      </div>
    </nav>
    <Routes>
      <Route path="/" element={<BookGalleryComponent />} />
      
      <Route path="/add-book" element={<BookSubmissionComponent />} />

      <Route path="/edit-book/:id" element={<BookSubmissionComponent />} />

    </Routes>
    </>
  );
}

export default App;
