import React, { useEffect, useState } from "react";
import axios from "axios";
import { Book } from "./types";
import BookList from "./components/BookList";
import BookForm from "./components/BookForm";

const API_URL = "https://crudcrud.com/api/118894e302c64df5b60863cf38ff2bfa/books";

const App: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);

  const fetchBooks = async () => {
    try {
      const response = await axios.get(API_URL);
      setBooks(response.data);
    } catch (error) {
      console.error("Erro ao buscar livros:", error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const addBook = async (book: Book) => {
    try {
      const response = await axios.post(API_URL, book);
      setBooks([...books, response.data]);
    } catch (error) {
      console.error("Erro ao adicionar livro:", error);
    }
  };

  const deleteBook = async (id: string) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setBooks(books.filter((b) => b._id !== id));
    } catch (error) {
      console.error("Erro ao remover livro:", error);
    }
  };

  const toggleStatus = async (id: string, currentStatus: string) => {
    try {
      const updatedStatus: "Lido" | "Não lido" = currentStatus === "Lido" ? "Não lido" : "Lido";
      const bookToUpdate = books.find((b) => b._id === id);
      if (!bookToUpdate) return;
      const updatedBook = { ...bookToUpdate, status: updatedStatus };
      await axios.put(`${API_URL}/${id}`, updatedBook);
      setBooks(books.map((b: Book) => (b._id === id ? updatedBook : b)));
    } catch (error) {
      console.error("Erro ao atualizar status:", error);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      <h1>📚 Catálogo de Livros</h1>
      <BookForm onAdd={addBook} />
      <BookList books={books} onDelete={deleteBook} onToggle={toggleStatus} />
    </div>
  );
};

export default App;
