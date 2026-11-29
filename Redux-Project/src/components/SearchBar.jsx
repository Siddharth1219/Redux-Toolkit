import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'

const SearchBar = () => {
  const dispatch = useDispatch()
  const [text, setText] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()

    dispatch(setQuery(text))
    setText('')
  }

  return (
    <div>
      <form onSubmit={(e) => { submitHandler(e) }} className='flex p-10'>
        <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        required
        type="text" placeholder='Search...'
        className='bprder-2-white px-4 py-2 rounded-md text-black ' />

        <button className= 'active:scale-0.95 bg-blue-500 p-2 rounded-md ml-2'>Search</button>
      </form>
    </div>
  )
}

export default SearchBar
