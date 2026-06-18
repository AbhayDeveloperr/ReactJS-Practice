import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([]);


  const submitHandler=(e)=>{
    e.preventDefault()
      
    const copyTask = [...task]
    copyTask.unshift({title,details})
    setTask(copyTask) 

    setTitle('')
    setDetails('')
  }

  const deleteNote=(idx)=>{
    const copyTask = [...task]
    copyTask.splice(idx,1)
    setTask(copyTask)
  }

  return (
    <div className='h-screen bg-[#111] text-white'>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex flex-col m-6 gap-4'>
        <h1 className='text-2xl font-bold'>Add Your Notes</h1>
        <input required onChange={(e)=>{
          setTitle(e.target.value); 
        }} className='border-2 py-2 px-5 w-full' type="text" placeholder='Your Title' value={title} />
        <textarea required onChange={(e)=>{
          setDetails(e.target.value); 
        }} className='border-2 pb-18 px-4 w-full'  placeholder='Enter Your Details' value={details}></textarea>
        <button className='bg-sky-600 w-full py-2 px-4 cursor-pointer active:scale-95 font-bold'>Add Notes</button>
      </form>

      <div>
        <h1 className='font-bold text-2xl m-6'>Recent Notes</h1>
        <div className='flex flex-wrap gap-4'>
          {task.map(function(elem,idx){
            return <div key={idx} className=" w-46 h-60 ml-6 rounded-2xl wrap-break-word relative bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSf3bUzcfjXEgpNynCGXAL2naN49al7QDepIQ&s')]">
                        <h1 className=' px-4 py-2 text-lg font-semibold text-black m-2 ml-4'>{elem.title}</h1>
                        <p className='px-4 ml-3 text-sm text-black'>{elem.details}</p>
                        <button onClick={()=>[
                          deleteNote(idx)
                        ]} className='text-red-500 px-6 cursor-pointer active:scale-95 absolute bottom-4'>Delete Note</button>
                  </div>    
          })}
        </div>        
      </div>
    </div>
  )
}

export default App
