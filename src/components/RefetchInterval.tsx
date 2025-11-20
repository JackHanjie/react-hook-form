import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'

const fetchData = async (currentId: number) => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${currentId}`)
  if (!res.ok) {
    throw new Error('Network response was not ok')
  }
  return res.json()
}

const RefetchIntervals = () => {
  const [currentId, setCurrentId] = useState(1)

  const { data, isLoading, error } = useQuery({
    queryKey: ['refetch-interval', currentId],
    queryFn: () => fetchData(currentId),
    // refetchInterval: 5000,
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentId((prevId) => (prevId < 200 ? prevId + 1 : 1));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (isLoading) {
    return <div>Loading...</div>
  }
  if (error) {
    return <div>Error: {error.message}</div>
  }

  

  return (
    <div>
      <h2>RefetchInterval</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
      <button onClick={() => setCurrentId(prevId => prevId < 200 ? prevId + 1 : 1)}>Reset ID</button>
    </div>
  )
}

export default RefetchIntervals