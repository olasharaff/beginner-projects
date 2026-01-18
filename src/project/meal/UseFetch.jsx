import axios from 'axios';
import React, { useEffect, useState } from 'react'

function UseFetch(url) {
    const [meals, setMeals] = useState(()=> {
        const value = []
        return value
    });
    useEffect(()=> {
        axios.get(url).then((res)=> {
            setMeals(res.data.meals)
        }).catch((err)=> {
            console.log(err)
        })
    }, [])
  return (
   [meals]
  )
}

export default UseFetch