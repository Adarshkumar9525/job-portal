import { createContext } from "react";
import React from 'react'
export const AppContext = createContext()
import { useState } from "react";
import { useEffect } from "react";
import { jobsData } from '../assets/assets'

export const AppContextProvider =  (props)=> {
    const [searchFilter, setSearchFilter] = useState({
        title: "",
        location: "",
    })
    const [isSearched, setIsSearched] = useState(false)
    const [jobs,setjobs]= useState([])
    const [showRecruiterLogin, setShowRecruiterLogin] = useState(false);

    // funcction to fecth jobs
 const fetchJobs = async () => {
 setjobs(jobsData)
 }
 useEffect(() => {
    fetchJobs()
 })


    const value = {
  setSearchFilter,
  searchFilter,
  isSearched,
  setIsSearched,
  jobs,
  setjobs,
  showRecruiterLogin,
  setShowRecruiterLogin
  
    }
    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}