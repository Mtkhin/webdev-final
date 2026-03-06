import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export function BookDetail () {

  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: "",
    author: ""
  });

  useEffect(() => {
    loadBook();
  }, []);

  async function loadBook() {

    try {

      const response = await fetch(`http://localhost:3000/api/book/${id}`, {
        credentials: "include"
      });

      const data = await response.json();

      // ensure fields exist so inputs don't break
      setBook({
        title: data.title || data.name || "",
        author: data.author || data.writer || ""
      });

    } catch (err) {
      console.error(err);
    }
  }

  async function updateBook() {

    try {

      const response = await fetch(`http://localhost:3000/api/book/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify(book)
      });

      if (response.ok) {
        alert("Book updated");
      }

    } catch (err) {
      console.error(err);
    }
  }

  async function deleteBook() {

    try {

      const response = await fetch(`http://localhost:3000/api/book/${id}`, {
        method: "DELETE",
        credentials: "include"
      });

      if (response.ok) {
        alert("Book deleted");
        navigate("/books");
      }

    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div>

      <h2>Book Detail</h2>

      <div>
        <label>Title </label>
        <input
          value={book.title}
          onChange={(e)=>setBook({...book, title:e.target.value})}
        />
      </div>

      <div>
        <label>Author </label>
        <input
          value={book.author}
          onChange={(e)=>setBook({...book, author:e.target.value})}
        />
      </div>

      <br/>

      <button onClick={updateBook}>
        Update Book
      </button>

      <button onClick={deleteBook}>
        Delete Book
      </button>

    </div>
  );
}