import { useQuery } from '@tanstack/react-query'

const TanstackQuery = () => {
  const { data, isLoading, error }: any = useQuery({
    queryKey: ['tanstack-query'],
    queryFn: () => fetch('https://jsonplaceholder.typicode.com/todos').then((res) => res.json()),
  })
  if (isLoading) {
    return <div>Loading...</div>
  }
  if (error) {
    return <div>Error: {error.message}</div>
  }

  return (
    <div>
      <h2>TanstackQuery</h2>
      {
        data?.map((item: { id: number; title: string, completed: boolean }) => (
          <li key={item.id}>
            {item.title}
            {item.completed ? '✅' : '❌'}
          </li>
        ))
      }
    </div>
  )
}

export default TanstackQuery