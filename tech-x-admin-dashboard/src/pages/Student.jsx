import { useState,useEffect, useContext } from "react";
import {Link} from 'react-router-dom'
import Layout from "../components/Layout";
import { AppContext } from "../components/AppContext";
import { CgHomeAlt } from "react-icons/cg";
import { IoIosSearch } from "react-icons/io";
import { MdOutlineCancel } from "react-icons/md";
import { MdCall } from "react-icons/md";
import { FaEnvelope } from "react-icons/fa";
import PHOTOS from "../assets/images/images";
const Student = () => {
    const baseUrl = useContext(AppContext);
    const token = sessionStorage.getItem('token');
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [reload, setReload] = useState(false);
    const [error, setError] = useState(null);  
    const [selectedStudentId, setSelectedStudentId] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const studentsPerPage = 20;
    const indexOfLastStudent = currentPage * studentsPerPage;
    const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;
    const currentStudents = students.slice(indexOfFirstStudent, indexOfLastStudent);
    const [searchTerm, setSearchTerm] = useState("");

    const exportToCSV = () => {
        const headers = ['First Name', 'Last Name', 'Email', 'Phone', 'UserType', 'Location'];
        const rows = students.map(student => [
            student.firstName,
            student.lastName,
            student.email,
            student.phoneNumber,
            student.userType,
            student.location
        ]);
        
        if (rows.length > 0){
            let csvContent ='data:text/csv;charset=utf-8,' + [headers, ...rows].map(e => e.join(',')).join('\n');
            const encodedUri = encodeURI(csvContent);
            const link = document.createElement('a');
            link.setAttribute('href', encodedUri);
            link.setAttribute('download', 'students.csv');
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } else {
            setError("No students available to export.");
        } 
    };

    useEffect( () => {
        const getStudent = async () =>{
            setLoading(true);  
            setError(null);  
            try{
                const response = await fetch(`${baseUrl}/student`, {
                    method: 'GET',
                    headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                    },
                })
                const data = await response.json()
                if (!response.ok) {
                    throw new Error(data.message || "Failed to load students, please reload.");
                }
                setStudents(data.students || [])
            }catch(error){
                setError(error.message || "Failed to load students, please reload.");
            }finally{
                setLoading(false);
            }
        }
        getStudent()
    },[reload]);

    const selectedStudent = students.find((s) => s._id === selectedStudentId);
    return(
       
        <Layout title='Student'>
            {error ? 
                <div className="no-resource-yet">
                    <img src={PHOTOS.errorImg} alt="error image" />
                    <p>{error}</p>
                    <button className="reload-button" onClick={() => setReload(prev => !prev)}>Reload</button>
                </div> 
            :
                <div>
                    <div className="resource-header">
                        <div className="resource-header-left">
                            <button className="export-csv-btn" onClick={exportToCSV}>Export CSV</button>
                            <Link to='/add-student' className="add-student-btn">Add Student</Link>
                        </div>
                        <div className="resource-header-right">
                            <Link to='/' className="go-home" title="Back to Home">
                                <span><CgHomeAlt/></span>
                                Back to Home
                            </Link>
                        </div>
                    </div>

                    { loading ? 
                        <div className="no-resource-yet">
                            <span className="loader"></span>
                            <p className="text-[25px]">Loading...</p>
                        </div>
                    :
                        <div>

                            <div className="controls-row">
                                    
                                <div className="search-bar">
                                    <IoIosSearch/>
                                    <input
                                        type="search"
                                        placeholder="Search for a student by name or email"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="search-input"
                                    />
                                </div>

                            </div>

                            <div className="resource-content">
                                <section className="resource-list-section">

                                    <table className="resource-table" role="grid" aria-label="Students list">
                                        <thead>
                                            <tr>
                                                <th scope="col">Dp</th>
                                                <th scope="col">FIRST NAME</th>
                                                <th scope="col">LAST NAME</th>
                                                <th scope="col">PHONE</th>
                                                <th scope="col">EMAIL</th>
                                                <th scope="col">LOCATION</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                           
                                            {students.length > 0 ? 
                                                students.map((student) => (
                                                    <tr
                                                    key={student._id}
                                                    className={student._id === selectedStudentId ? "selected-row" : ""}
                                                    onClick={() => setSelectedStudentId(student._id)}
                                                    tabIndex={0}
                                                    role="row"
                                                    aria-selected={student._id === selectedStudentId}
                                                    >

                                                    <td>
                                                        <img
                                                        src={student.image}
                                                        alt={`Avatar of ${student.firstName} ${student.lastName}`}
                                                        className="avatar"
                                                        width={32}
                                                        height={32}
                                                        loading="lazy"
                                                        onError={(e) => {
                                                            e.target.onerror = null;
                                                            e.target.src ='/default.png'
                                                        }}
                                                        />
                                                    </td>
                                                    <td>{student.firstName}</td>
                                                    <td>{student.lastName}</td>
                                                    <td>{student.phoneNumber}</td> 
                                                    <td>{student.email.length > 8 ?  student.email.slice(0, 8)+'...' : student.email }  </td>
                                                    <td>{student.location.length > 8 ? student.location.slice(0, 8) + '...' : student.location}</td>

                                                </tr>
                                                ))
                                                :
                                                <p>There are no students available yet</p>
                                            }
                                        </tbody>
                                    </table>
                            
                                </section>
                                
                                <section className="resource-details-section" aria-label="Selected student details">
                                    {selectedStudent ? (
                                        <div>
                                            
                                            <div className="resource-details-header">
                                                <MdOutlineCancel
                                                    className="unselect-button"
                                                    aria-label="unselect student"
                                                    role="button"
                                                    tabIndex={0} 
                                                    onClick={() => {setSelectedStudentId('');}}
                                                />
                                            </div>
                                        
                                            <div className="user-profile">
                                                {/* <p className="user-id">{selectedStudent._id}</p> */}
                                                <img
                                                    src={selectedStudent.image}
                                                    alt={`Portrait of ${selectedStudent.firstName} ${selectedStudent.lastName}`}
                                                    className="profile-image"
                                                    loading="lazy"
                                                    onError={(e) => {
                                                        e.target.onerror = null;
                                                        e.target.src = "/default.png";
                                                    }}
                                                />
                                                <h2 className="user-fullname">
                                                    {selectedStudent.firstName} {selectedStudent.lastName}
                                                </h2>
                                                <p className="user-role">{selectedStudent.userType}</p>
                                                {selectedStudent.course > 0 ?
                                                    <ul className="courses-enrolled-in">
                                                      {selectedStudent.course.map( (course, index) => {
                                                        <li key={index}>{course}</li>
                                                      })}  
                                                    
                                                    </ul>
                                                :
                                                <p>No course</p>
                                                }
                                                <div className="contact-info">
                                                    <p role="button" aria-label="contact student"><MdCall/> {selectedStudent.phoneNumber}</p>
                                                    <p role="button" aria-label="Email student"><a href={`mailto:${selectedStudent.email}`} target="_blank"> <FaEnvelope/> {selectedStudent.email}</a></p>
                                                </div>
                                                <p className="user-location">{selectedStudent.location}</p>
                                            </div>
                            
                                        </div>
                                        ) : 
                                        (<p className="no-selected-user">No student selected</p>)
                                    }
                                </section>
                            </div>
                            
                        </div>
                    }
                </div>
            }       
        </Layout>
    )
    
}

export default Student