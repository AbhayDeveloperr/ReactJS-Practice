import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './assets/components/Card'

const App = () => {

  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);

  const getData=async()=>{
    const response= await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=24`)
    setUserData(response.data)
  }

  useEffect(function(){
    getData()
  },[index])

  let printUserData = 'No data available'
  if(userData.length>0){
    printUserData = userData.map(function(elem,idx){
      return <Card elem = {elem} />
    })
  }

  const incInd=()=>{
    setIndex(index+1)
  }
  const decInd=()=>{
    if(index>1){
      setIndex(index-1)
    }
  }


  return (
    <div className='h-screen bg-[#111] text-white overflow-auto'>
      <button onClick={getData} className='bg-green-400 cursor-pointer px-5 py-2 mx-16 mt-3 '>Get Data</button>
      <div className='flex px-16 py-8 gap-7 flex-wrap overflow-auto'>
        {printUserData}
      </div>
      <div className='flex items-center justify-center gap-6'>
        <button onClick={decInd} className='bg-blue-400 px-4 py-2 mb-4 font-semibold'>Prev</button>
        <button onClick={incInd} className='bg-blue-400 px-4 py-2 mb-4 font-semibold'>Next</button>
      </div>
    </div>
  )
}

export default App
