import React from "react";
import { Book } from "../types";

interface BookItemProps {
  book: Book;
  onDelete: (id: string) => void;
  onToggle: (id: string, status: string) => void;
}

const BookItem: React.FC<BookItemProps> = ({ book, onDelete, onToggle }) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
      <h3>{book.title}</h3>
      <p>Autor: {book.author}</p>
      <p>Status: {book.status}</p>
      <button onClick={() => onToggle(book._id!, book.status)}>
        Alternar Status
      </button>
      <button onClick={() => onDelete(book._id!)}>Remover</button>
    </div>
  );
};

export default BookItem;
