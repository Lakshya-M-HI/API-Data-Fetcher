import React, { useEffect, useState } from 'react'

const App = () => {

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)


  useEffect(() => {

    const fetchData = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos/1")

        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }

        const json = await response.json()
        setData(json)

      } catch (error) {
        setError(error.message)
      }
      finally {
        setLoading(false)
      }
    }

    fetchData()

  }, [])

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error}</p>


  return (
    <div>
      <h3>{data.title}</h3>
      <p>Status: {data.completed ? 'Done' : 'Pendng'}</p>

    </div>
  )
}

export default App
