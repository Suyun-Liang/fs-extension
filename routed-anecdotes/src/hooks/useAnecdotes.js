import { useEffect, useState } from "react";
import anecdotesService from "../services/anecdotes";

export function useAnecdotes() {
  const [anecdotes, setAnecdotes] = useState(null);

  useEffect(() => {
    anecdotesService.getAll().then((data) => setAnecdotes(data));
  }, []);

  async function addAnecdote(anecdote) {
    const newAnecdote = await anecdotesService.createNew(anecdote);
    setAnecdotes([...anecdotes, newAnecdote]);
  }

  async function deleteAnecdote(id) {
    const deleted = await anecdotesService.deleteAnecdote(id);
    setAnecdotes(anecdotes.filter((a) => a.id !== deleted.id));
  }

  return { anecdotes, addAnecdote, deleteAnecdote };
}
