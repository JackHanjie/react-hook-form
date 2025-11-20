import { useQuery } from "@tanstack/react-query"
import { useState } from "react"

const fetchData = async (page: number = 1, limit: number = 10) => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/todos?_page=${page}&_limit=${limit}`)
  if (!res.ok) {
    throw new Error('Network response was not ok')
  }
  return res.json()
}

const Pagination = () => {
  const [page, setPage] = useState(1)

  const { data, isLoading, error } = useQuery({
    queryKey: ['pagination', page],
    queryFn: () => fetchData(page),
  })
  if (isLoading) {
    return <div>Loading...</div>
  }
  if (error) {
    return <div>Error: {error.message}</div>
  }

  return (
    <div>
      <h2>Pagination</h2>
      {
        data?.map((item: { id: number; title: string, completed: boolean }) => (
          <li key={item.id}>
            {item.id}:
            {item.title}
            {item.completed ? '✅' : '❌'}
          </li>
        ))
      }
      <div>
        <button onClick={() => setPage(page - 1)} disabled={page === 1}>Previous</button>
        <button onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  )
}

export default Pagination