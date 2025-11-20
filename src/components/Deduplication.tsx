import { useQuery } from "@tanstack/react-query"



const getRandomNumber = () => {
  return Promise.resolve(Math.random())
}



const Deduplication = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['deduplication'],
    queryFn: getRandomNumber,
  })
  if (isLoading) {
    return <div>Loading...</div>
  }
  if (error) {
    return <div>Error: {error.message}</div>
  }
  return (
    <div>Deduplication: {data}</div>
  )
}

export default Deduplication