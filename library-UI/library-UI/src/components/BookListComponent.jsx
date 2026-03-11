import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllBook, deleteBook } from "../services/LibraryServicce";

function BookListComponent() {
  const [books, setBooks] = useState([]);

  const navigator = useNavigate();

  function getAllBooks() {
    getAllBook()
      .then((Response) => {
        setBooks(Response.data);
      })
      .catch((error) => {
        console.error("API Error", error);
      });
  }

  function removeBooks(id) {
    console.log(id);

    deleteBook(id)
      .then((response) => {
        getAllBooks();
      })
      .catch((error) => {
        console.error(error);
      });
  }

  useEffect(() => {
    getAllBooks();
  }, []);

  return (
    <div className="container">
      <h2 className="text-center mt-4">List of Books</h2>
      <table className="table table-hover mt-3">
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Title</th>
            <th scope="col">Author</th>
            <th scope="col">Genre</th>
            <th scope="col">Pages</th>
            <th scope="col">Publish Year</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id} className="align-middle">
              <td>{book.id}</td>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.genre}</td>
              <td>{book.pages}</td>
              <td>{book.publishYear}</td>
              <td>
                <button
                  className="btn btn-info me-2"
                  onClick={() => navigator(`/edit-book/${book.id}`)}
                >
                  Edit
                </button>
                <button className="btn btn-danger me-2" onClick={() => removeBooks(book.id)}>
                  Delet
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BookListComponent;
