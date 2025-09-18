import React from 'react'

export default function ConfButton(props) {
  const {text, func}  = props;
    return (
    <button onClick={func} className='max-w-[200px] m-auto mt-10 blueborder border-solid border-2 bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-md'>
        {text}
      </button>
  )
}
