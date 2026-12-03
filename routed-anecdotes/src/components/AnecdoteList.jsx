import { useAnecdotes } from "../hooks/useAnecdotes";

const AnecdoteList = () => {
  const { anecdotes, deleteAnecdote } = useAnecdotes();
  async function handelDelete(id) {
    await deleteAnecdote(id);
  }
  if (!anecdotes) {
    return <div>loading</div>;
  }
  return (
    <div>
      <h2>Anecdotes</h2>
      <ul>
        {anecdotes.map((anecdote) => (
          <li key={anecdote.id}>
            {anecdote.content}{" "}
            <button onClick={() => handelDelete(anecdote.id)}>delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AnecdoteList;
