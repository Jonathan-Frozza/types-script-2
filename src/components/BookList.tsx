import React from "react";
import { Book } from "../types";
import BookItem from "./BookItem";

interface BookListProps {
  books: Book[];
  onDelete: (id: string) => void;
  onToggle: (id: string, status: string) => void;
}

const BookList: React.FC<BookListProps> = ({ books, onDelete, onToggle }) => {
  return (
    <div>
      {books.map((book) => (
        <BookItem key={book._id} book={book} onDelete={onDelete} onToggle={onToggle} />
      ))}
    </div>
  );
};

export default BookList;
