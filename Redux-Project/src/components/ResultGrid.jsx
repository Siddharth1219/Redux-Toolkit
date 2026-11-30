import React, {useCallback, useEffect} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {fetchPhotos, fetchVideos, fetchGifs} from '../redux/features/searchSlice'
import {setQuery, setLoading,setError, setResults} from '../redux/features/searchSlice'

const ResultGrid = () => {

    const {query, activeTabs, results, loading, error} = useSelector((store)=>store.search)

  return (
    <div>
      
    </div>
  )
}

export default ResultGrid
