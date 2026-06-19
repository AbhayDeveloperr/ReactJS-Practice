import React from 'react'

const Card = (props) => {
  return (
    <div>
      <a href={props.elem.url}>
        <div className='h-52 w-40'>
            <img className='object-cover h-full w-full rounded-2xl' src={props.elem.download_url} />
        </div>
         <h1>{props.elem.author}</h1>
      </a>
    </div>
  )
}

export default Card
