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

  
  let printUserData = <h1 className='text-3xl'>Loading...</h1>
  if(userData.length>0){
    printUserData = userData.map(function(elem,idx){
      return <Card elem = {elem} />
    })
  }
  
  useEffect(function(){
    getData()
  },[index])

  const incInd=()=>{
    setIndex(index+1)
  }
  const decInd=()=>{
    if(index>1){
      setIndex(index-1)
    }
  }

  const setInd2=()=>{
    setIndex(2)
  }
  const setInd3=()=>{
    setIndex(3)
  }
  const setInd4=()=>{
    setIndex(4)
  }


  return (
    <div className='h-screen bg-[#111] text-white overflow-auto'>
      <button onClick={getData} className='bg-green-400 cursor-pointer px-5 py-2 mx-16 mt-3 active:scale-95 '>Get Data</button>
      <div className='flex px-16 py-8 gap-7 flex-wrap overflow-auto'>
        {printUserData}
      </div>
      <div  className='flex items-center justify-center gap-6'>
        <button style={{opacity: index ==1 ? 0.6 : 1}} onClick={decInd} className='bg-blue-400 px-4 py-2 mb-4 font-semibold cursor-pointer active:scale-95'>Prev</button>
        <button style={{opacity: index>1 ? 1 : 0.6}} className='bg-blue-400 px-4 py-2 mb-4 font-semibold cursor-pointer active:scale-95'>1</button>
        <button style={{opacity: index ==2 ? 0.6 : 1}} onClick={setInd2} className='bg-blue-400 px-4 py-2 mb-4 font-semibold cursor-pointer active:scale-95'>2</button>
        <button style={{opacity: index ==3 ? 0.6 : 1}} onClick={setInd3} className='bg-blue-400 px-4 py-2 mb-4 font-semibold cursor-pointer active:scale-95'>3</button>
        <button style={{opacity: index ==4 ? 0.6 : 1}} onClick={setInd4} className='bg-blue-400 px-4 py-2 mb-4 font-semibold cursor-pointer active:scale-95'>4</button>
        <button onClick={incInd} className='bg-blue-400 px-4 py-2 mb-4 font-semibold cursor-pointer active:scale-95'>Next</button>
      </div>
    </div>
  )
}

export default App
