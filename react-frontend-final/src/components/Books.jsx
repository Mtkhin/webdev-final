import { useEffect, useState } from "react";

export default function Books() {

  const [books, setBooks] = useState([]);

  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    quantity: 1,
    location: "",
    status: "ACTIVE"
  });

  useEffect(() => {
    loadBooks();
  }, []);

  async function loadBooks() {
    try {
      const res = await fetch("http://localhost:3000/api/book", {
        credentials: "include"
      });

      const data = await res.json();

      if (Array.isArray(data)) setBooks(data);
      else if (Array.isArray(data.books)) setBooks(data.books);

    } catch (err) {
      console.error(err);
    }
  }

  async function createBook() {

    try {
  
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/book`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify(newBook)
      });
  
      if (!res.ok) {
        console.log(await res.text());
        return;
      }
  
      setNewBook({
        title:"",
        author:"",
        quantity:1,
        location:"",
        status:"ACTIVE"
      });
  
      loadBooks();
  
    } catch (err) {
      console.error(err);
    }
  }

  async function updateBook(id, book) {

    try {

      const res = await fetch(`http://localhost:3000/api/book/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify(book)
      });

      if (!res.ok) {
        console.log(await res.text());
        return;
      }

      loadBooks();

    } catch (err) {
      console.error(err);
    }
  }

  async function deleteBook(id) {

    try {

      const res = await fetch(`http://localhost:3000/api/book/${id}`, {
        method: "DELETE",
        credentials: "include"
      });

      if (!res.ok) {
        console.log(await res.text());
        return;
      }

      loadBooks();

    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div>

      <h2>Book Management</h2>

      <h3>Create New Book</h3>

      <input
        placeholder="Title"
        value={newBook.title}
        onChange={(e)=>setNewBook({...newBook, title:e.target.value})}
      />

      <input
        placeholder="Author"
        value={newBook.author}
        onChange={(e)=>setNewBook({...newBook, author:e.target.value})}
      />

      <input
        type="number"
        placeholder="Quantity"
        value={newBook.quantity}
        onChange={(e)=>setNewBook({...newBook, quantity:e.target.value})}
      />

      <input
        placeholder="Location"
        value={newBook.location}
        onChange={(e)=>setNewBook({...newBook, location:e.target.value})}
      />

      <button onClick={createBook}>
        Add Book
      </button>

      <hr/>

      <h3>Books</h3>

      {books.map((book)=>(
        <div key={book._id} style={{marginBottom:"10px"}}>

          <input
            value={book.title || ""}
            onChange={(e)=>setBooks(
              books.map(b=>b._id===book._id ? {...b, title:e.target.value}:b)
            )}
          />

          <input
            value={book.author || ""}
            onChange={(e)=>setBooks(
              books.map(b=>b._id===book._id ? {...b, author:e.target.value}:b)
            )}
          />

          <input
            type="number"
            value={book.quantity || 0}
            onChange={(e)=>setBooks(
              books.map(b=>b._id===book._id ? {...b, quantity:e.target.value}:b)
            )}
          />

          <input
            value={book.location || ""}
            onChange={(e)=>setBooks(
              books.map(b=>b._id===book._id ? {...b, location:e.target.value}:b)
            )}
          />

          <button onClick={()=>updateBook(book._id, book)}>
            Update
          </button>

          <button onClick={()=>deleteBook(book._id)}>
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}