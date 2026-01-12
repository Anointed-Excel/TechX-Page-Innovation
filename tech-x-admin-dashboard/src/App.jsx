import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import ScrollHandler from './components/ScrollHandler'
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword'
import ProtectedRoute from "./components/ProtectedRoute";
import Home from './pages/Home';
import Student from './pages/Student';
import AddStudent from './pages/AddStudent';
import Verification from './pages/Verification';
import Affiliate from './pages/Affiliate';
import AddAffiliate from './pages/AddAffiliate';
import Admin from './pages/Admin';
import AddAdmin from './pages/AddAdmin';
import StudentPayment from './pages/StudentPayment';
import AffiliatePayment from './pages/AffiliatePayment';
import Course from './pages/Course';
import AddCourse from './pages/AddCourse';
import EditCourse from './pages/EditCourse';
import NotFound from './pages/NotFound';
function App() {
  return (
    <Router>
      <ScrollHandler />
      <Routes>
        <Route path="/" element={ 
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } /> 

        <Route path="*" element={
          <ProtectedRoute>
            <NotFound />
          </ProtectedRoute>
        } />
        <Route path='/student' element={
          <ProtectedRoute>
            <Student />
          </ProtectedRoute>
        } />
        <Route path='/add-student' element={
          <ProtectedRoute>
            <AddStudent />
          </ProtectedRoute>
        } />

        <Route path='/verify-otp' element={
          <ProtectedRoute>
            <Verification />
          </ProtectedRoute>
        } />

        <Route path='/affiliate' element={
          <ProtectedRoute>
            <Affiliate />
          </ProtectedRoute>
        } />

        <Route path='/add-affiliate' element={
          <ProtectedRoute>
            <AddAffiliate />
          </ProtectedRoute>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   
        } />

        <Route path='/student-withdrawal-request' element={
          <ProtectedRoute>
            <StudentPayment />
          </ProtectedRoute>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   
        } />

        <Route path='/affiliate-withdrawal-request' element ={
          <ProtectedRoute>
            <AffiliatePayment />
          </ProtectedRoute>
        } />

        <Route path='/admin' element ={
          <ProtectedRoute>
            <Admin />
          </ProtectedRoute>
        } />

         <Route path='/add-admin' element ={
          <ProtectedRoute>
            <AddAdmin />
          </ProtectedRoute>
        } />

         <Route path='/course' element ={
          <ProtectedRoute>
            <Course />
          </ProtectedRoute>
        } />

         <Route path='/add-course' element ={
          <ProtectedRoute>
            <AddCourse />
          </ProtectedRoute>
        } />

          <Route path='/edit-course' element ={
          <ProtectedRoute>
            <EditCourse />
          </ProtectedRoute>
        } />

                 
        <Route path="/admin-login" element={<Login />} /> 
        <Route path="/admin-forgot-password" element={<ForgotPassword />} />
        <Route path="/admin-reset-password" element={<ResetPassword />} />
      </Routes>
    </Router>
  )
}

export default App
