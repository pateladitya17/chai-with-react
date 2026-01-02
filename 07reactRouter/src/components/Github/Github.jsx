import React from 'react'
import { useState, useEffect } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data = useLoaderData()
    // const [data, setData] = useState([])
    // useEffect(() => {
    //     fetch('https:api.github.com/users/pateladitya17')
    //     .then(response => response.json())
    //     .then(data => {
            // console.log(data);
    //         setData(data)
    //     })
    // }, [])

  return (
    <div className='flex gap-3 text-center m-4 bg-gray-600 text-white p-4 text-3xl'>
        <img src={data.avatar_url} alt="Git picture" width={300} />
        User Name: {data.name}
        <br />
      Github Repositories: {data.public_repos}
      
    </div>
  )
}

export default Github


export const githubInfoLoader = async () => {
   const response = await fetch('https:api.github.com/users/pateladitya17')
   return response.json()
}