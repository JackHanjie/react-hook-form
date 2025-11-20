import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

interface Todo {
  id?: number;
  title: string;
  completed: boolean;
}

const postTodo = async (newTodo: Todo) => {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newTodo),
  });

  if (!response.ok) throw new Error("Network response was not ok");
  return response.json();
};

const MutatingData = () => {
  const queryClient = useQueryClient()

  const [title, setTitle] = useState('')

  const { mutate, status, error } = useMutation({
    mutationFn: postTodo,
    onSuccess: (data) => {
      console.log(data)
      queryClient.invalidateQueries({ queryKey: ['mutating-data'] })
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    mutate({ title, completed: false })
    setTitle('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button type="submit" disabled={status === "pending"}>
        {status === "pending" ? "Adding..." : "Add Todo"}
      </button>
      {status === 'success' && <div>Success!</div>}
      {error && <div>Error: {error.message}</div>}
    </form>
  )
}

export default MutatingData