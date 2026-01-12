import { useState,useEffect ,useContext} from "react";
import { Link, useNavigate } from 'react-router-dom'
import Layout from "../components/Layout"
import { CgHomeAlt } from "react-icons/cg";
import { IoIosSearch } from "react-icons/io";
import { MdOutlineCancel } from "react-icons/md";
import { LuTrash2 } from "react-icons/lu";
import { GoCheckCircleFill } from "react-icons/go";
import { FaRegCircleQuestion } from "react-icons/fa6";
import { FiEdit } from "react-icons/fi";
import PHOTOS from "../assets/images/images";
import { AppContext } from "../components/AppContext";
const Course = () => {
    
    const baseUrl = useContext(AppContext);
    const token = sessionStorage.getItem('token');
    const navigate = useNavigate();
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isDeleting, setIsDeleting] = useState(false);
    const [prompt, setPrompt] = useState(null);
    const [status, setStatus] = useState(null); // null, 'success', 'error', 'prompt'
    const [reload, setReload] = useState(false);
    const [error, setError] = useState(null);  
    const [message, setMessage] = useState(null);  
    const [selectedCourseId, setselectedCourseId] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const coursesPerPage = 20;
    const indexOfLastCourse = currentPage * coursesPerPage;
    const indexOfFirstCourse = indexOfLastCourse - coursesPerPage;
    const currentCourses = courses.slice(indexOfFirstCourse, indexOfLastCourse);
    const [searchTerm, setSearchTerm] = useState("");    

    const exportToCSV = () => {
        const headers = ['Title', 'Description', 'Price', 'Duration'];
        const rows = courses.map(course => [
            course.title,
            course.description,
            course.price,
            course.duration
        ]);
        if (rows.length > 0){
            let csvContent ='data:text/csv;charset=utf-8,' + [headers, ...rows].map(e => e.join(',')).join('\n');
            const encodedUri = encodeURI(csvContent);
            const link = document.createElement('a');
            link.setAttribute('href', encodedUri);
            link.setAttribute('download', 'courses.csv');
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }else {
            setError("No courses available to export.");
        }; 
    };
    
    useEffect( () => {
        const getCourses = async () =>{
            setLoading(true);  
            setError(null); 
            try{
                const response = await fetch(`${baseUrl}/course`, {
                    method: 'GET',
                    headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                    },
                })
                const data = await response.json()
                if (!response.ok) {
                    throw new Error(data.message || "Failed to load courses, please reload.");
                }
                setCourses(data.courses || [])
            }catch(error){
                setError(error.message || "Failed to load courses, please reload.");
            }finally{
                setLoading(false);
            }
        }
        getCourses()
    },[reload]);
    
    const handleEdit = (id, title, description, price, duration) => {
        navigate(`/edit-course`,{
            state: {
            tid: id,
            ttitle: title,
            tdescription: description,
            tprice: price,
            tduration: duration
            },
        });
    };   
    
    const handleDelete = async () => {
        if (!selectedCourseId) return;
        setIsDeleting(true);  
        setMessage(null);
        try{
            const response = await fetch(`${baseUrl}/course/${selectedCourseId}/delete-course`,{
                method:'DELETE',
                headers:{
                    'Content-Type':'application/json',
                    'Authorization': `Bearer ${token}`
                }}
            )
            const data = await response.json()
            if (!response.ok){
                throw new Error(data.message || 'Something Went Wrong. Please try again')
            }
            setCourses(prevCourses => prevCourses.filter(course => course._id !== selectedCourseId));
            setMessage(data.message || 'Course deleted successfully');
            setStatus('success');
            setselectedCourseId('');        
        }catch(error){
            setMessage(error.message || 'Failed to delete course. Please try again')
            setStatus('error');
        }finally{
            setIsDeleting(false);
        }
    };

    // Render the appropriate DeletedMessage based on status
    const renderDeleteMessage = () => {
        switch (status) {
            case 'success':
                return (
                    <div className="success-div">
                        <div className="success-icon"><GoCheckCircleFill /></div>
                        <h3>Success</h3>
                        <p>{message}</p>
                        <hr/>
                        <div className="buttons-div">
                            <button onClick={() => {setMessage(''); setStatus(null); setPrompt(null);}} className="okay">Okay</button>
                        </div>
                    </div>
                );
            case 'error':
                return (
                    <div className="error-div">
                        <div className="error-icon"><MdOutlineCancel /></div>
                        <h3>Error</h3>
                        <p>{message}</p>
                        <hr/>
                        <div className="buttons-div">
                            <button onClick={() => {setMessage(''); setStatus(null); setPrompt(null);}} className="okay">Okay</button>
                        </div>
                    </div>
                );
            case 'prompt' :
                return(
                    <div className="prompt-div">
                        <div className="prompt-icon"><FaRegCircleQuestion /></div>
                        <h3>Are you sure?</h3>
                        <p>{prompt}</p>
                        <hr/>
                        <div className="buttons-div">
                            <button onClick={() => {setPrompt(null); setStatus(null);}} className="cancel">Cancel</button>
                            {/* <button onClick={() =>{ 
                                setPrompt(null); 
                                setStatus(null);
                                handleDelete; }} className="okay">Yes, Delete</button>
                            */}
                            <button onClick={handleDelete} className="okay" disabled={isDeleting}>
                                {isDeleting ? 'Deleting...' : 'Yes, Delete'}
                            </button>
                        </div>
                    </div>
                )
            default:
            return null;
        }
    };
    
    const selectedCourse = courses.find((s) => s._id === selectedCourseId);
    return(
       
        <Layout title='Courses'>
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
                            <Link to='/add-course' className="add-affiliate-btn">Add Courses</Link>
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
                            <div className="resource-content">
                                <section className="resource-list-section">

                                    <table className="resource-table courses" role="grid" aria-label="Courses list">
                                        
                                        <thead>
                                            <tr>
                                                <th scope="col">#</th>
                                                <th scope="col">TITLE</th>
                                                <th scope="col">DESCRIPTION</th>
                                                <th scope="col">NO of STU.</th>
                                                <th scope="col">PRICE</th>
                                                <th scope="col">DURATION</th>
                                            </tr>
                                        </thead>
                                        
                                        <tbody>
                                         
                                            {courses.length > 0 ?
                                                courses.map((course, index) => (
                                                    <tr
                                                        key={course._id}
                                                        className={course._id === selectedCourseId ? "selected-row" : ""}
                                                        onClick={() => setselectedCourseId(course._id)}
                                                        tabIndex={0}
                                                        role="row"
                                                        aria-selected={course._id === selectedCourseId}
                                                    >

                                                        <td>{index + 1}</td>
                                                        <td className='edit-delete-container'>{ course.title.length > 15 ? course.title.slice(0, 15)+'...' : course.title }
                                                            <div className='edit-delete'>
                                                                <button onClick={() => {
                                                                    handleEdit(course._id, course.title, course.description, course.price, course.duration
                                                                    )}} className="edit">Edit</button>
                                                                |
                                                                <button className="delete"  onClick={() => {
                                                                    setselectedCourseId(course._id);
                                                                    setPrompt("Are you sure you want to delete this course?");
                                                                    setStatus('prompt');
                                                                    }} disabled={isDeleting}>Delete
                                                                </button>
                                                            </div>
                                                        </td>
                                                        <td>{ course.description.length > 15 ?  course.description.slice(0, 15)+'...' : course.description }</td>
                                                        <td>{ course.studentsEnrolled.length }</td>
                                                        <td>{ course.price }</td>
                                                        <td>{ course.duration } </td>
                                                    </tr>
                                                ))
                                                :
                                                <p>There are no Courses available yet</p>
                                            }
                                        </tbody>
                                    </table>
                            
                                </section>
                                            
                                <section className="resource-details-section" aria-label="Selected course details">
                                    {selectedCourse ? (
                                        <div>
                                                                      
                                            <div className="resource-details-header">
                                                <LuTrash2
                                                    className="delete-button"
                                                    aria-label="delete course"
                                                    role="button"
                                                    tabIndex={0} 
                                                    onClick={() => {
                                                        setPrompt("Are you sure you want to delete this course?");
                                                        setStatus('prompt');
                                                    }} disabled={isDeleting}                            
                                                />
                                                <FiEdit
                                                    className="edit-button"
                                                    aria-label="edit course"
                                                    role="button"
                                                    tabIndex={0} 
                                                    onClick={() => {
                                                        handleEdit(selectedCourse._id, selectedCourse.title, selectedCourse.description, selectedCourse.price, selectedCourse.duration
                                                                    )
                                                    }}
                                                />
                                                 <MdOutlineCancel
                                                    className="unselect-button"
                                                    aria-label="unselect course"
                                                    role="button"
                                                    tabIndex={0} 
                                                    onClick={() => {setselectedCourseId('');}}
                                                />
                                                
                                            </div>
                                        
                                            <div className="course-profile">
                                                <h2>{selectedCourse.title}</h2>
                                                <p className="course-description">{selectedCourse.description}</p>
                                                <p>Duration: {selectedCourse.duration}</p>
                                                <p>Price: #{selectedCourse.price}</p>
                                                <p>Numbers of student enrolled: {selectedCourse.studentsEnrolled.length}</p>
                                                
                                            </div>
                            
                                        </div>
                                        ) : 
                                        (<p className="no-selected-user">No Course selected</p>)
                                    }
                                </section>
                            </div>

                             {status !== null && renderDeleteMessage()}
                        </div>
                    }
                </div>
            }       
        </Layout>
    )
    
}

export default Course