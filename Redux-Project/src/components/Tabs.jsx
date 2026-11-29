import React from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { setActiveTabs } from '../redux/features/searchSlice'

const Tabs = () => {
const tabs = ['Photos', 'Videos', 'Gifs']

const dispatch = useDispatch()

 const activeTabs = useSelector((state)=>state.search.activeTabs)

    return (
    <div className='flex gap-5 p-10'>
    {tabs.map(function(elem,idx){
        return <button
        className={`${activeTabs === elem ? 'bg-blue-600' : 'bg-gray-800 hover:bg-gray-700'} text-white font-bold py-2 px-4 rounded`}
        key={idx}
        onClick={() => {
            dispatch(setActiveTabs(elem))
        }}
        >
        {elem}
        </button>
    })}
    </div>
)
}

export default Tabs
