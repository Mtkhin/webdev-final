import { useParams } from "react-router-dom";
import { useState } from "react";

export default function BookBorrow () {

  const { id } = useParams();
  const [message, setMessage] = useState("");

  async function borrowBook() {

    try {

      const response = await fetch("http://localhost:3000/api/request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({
          bookId: id
        })
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Borrow request sent successfully");
      } else {
        setMessage(data.message || "Request failed");
      }

    } catch (err) {
      console.error(err);
      setMessage("Error sending request");
    }
  }

  return (
    <div>

      <h2>Borrow Book</h2>

      <button onClick={borrowBook}>
        Send Borrow Request
      </button>

      {message && <p>{message}</p>}

    </div>
  );
}