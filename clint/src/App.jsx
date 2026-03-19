import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import ApplyJob from './pages/ApplyJob'
import Application from './pages/Applications'
import RecruiterLogin from './components/RacruiterLogin'
import { useContext } from 'react'
import { AppContext } from './context/AppContext'
import Dashboard from './pages/Dashboard'
import ManageJob from './pages/ManageJob'
import AddJob from './pages/AddJob'
import ViewApplications from './pages/ViewApplications'
import 'quill/dist/quill.snow.css';

const App = () => {

  const { showRecruiterLogin } = useContext(AppContext);

  return (
    <div>

      {showRecruiterLogin && <RecruiterLogin />}

      <Routes>

        <Route path='/' element={<Home />} />
        <Route path='/apply-job/:id' element={<ApplyJob />} />
        <Route path='/applications' element={<Application />} />

        {/* Dashboard Nested Routes */}

        <Route path='/dashboard' element={<Dashboard />}>

          <Route path='add-job' element={<AddJob />} />
          <Route path='manage-job' element={<ManageJob />} />
          <Route path='view-applications' element={<ViewApplications />} />

        </Route>

      </Routes>

    </div>
  )
}

export default App