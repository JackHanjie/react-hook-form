import { useEffect, useState } from 'react'

const WithoutTanstackQuery = () => {
  const [id, setId] = useState(1)
  const [data, setData] = useState()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<Error>()

  const fetchData = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      const json = await response.json()
      setData(json)
    } catch (error: any) {
      setError(error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [id])

  return (
    <div>
      <h2>WithoutTanstackQuery</h2>
      <button onClick={() => setId(id + 1)}>ID: {id}</button>
      <p>Data: {JSON.stringify(data)}</p>
      <p>Is Loading: {isLoading.toString()}</p>
      <p>Error: {error?.message || 'No error'}</p>
    </div>
  )
}

export default WithoutTanstackQuery