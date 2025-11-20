import { useQuery } from "@tanstack/react-query"

const fetchData = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos')
  if (!res.ok) {
    throw new Error('Network response was not ok')
  }
  return res.json()
}

const StaleTime = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['stale-time'],
    queryFn: fetchData,
    staleTime: 5000,
  })
  if (isLoading) {
    return <div>Loading...</div>
  }
  if (error) {
    return <div>Error: {error.message}</div>
  }
  return (
    <div>StaleTime:{JSON.stringify(data)}</div>
  )
}

export default StaleTime