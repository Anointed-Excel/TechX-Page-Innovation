import { useContext, useEffect, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom";
import { MdOutlineError } from "react-icons/md";
import { GoCheckCircleFill } from "react-icons/go";
import Layout from "../components/Layout"
import { AppContext } from "../components/AppContext";
const EditCourse = () => {
    const baseUrl = useContext(AppContext);
    const location = useLocation();
    const navigate = useNavigate();
    const { tid, ttitle, tdescription, tprice, tduration } = location.state || {};
    const token = sessionStorage.getItem('token');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState("");
    const [duration, setDuration] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        let timeoutId;
        if (!tid || !ttitle || !tdescription || !tprice || !tduration) {
            setLoading(false);
            setError('Something went wrong. Please try again');
            timeoutId = setTimeout(() => navigate('/course'), 4000);
        } else {
            setTitle(ttitle);
            setDescription(tdescription);
            setPrice(tprice);
            setDuration(tduration);
            setLoading(false);
        }
        return () => clearTimeout(timeoutId);
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setSuccess("");

        if (!(title && description && price && duration)){
            setLoading(false);
            setError("All fields must be filled.");
            return;
        };
        if (isNaN(price) || Number(price) <= 0) {
            setLoading(false);
            setError("Price must be a positive number.");
            return;
        };
        const updateCourse = async () => {
            try{
                const response = await fetch(`${baseUrl}/course/${tid}/edit-course-details`, {
                    method:'PATCH',
                    headers:{
                        'Content-Type':'application/json',
                        'Authorization':`Bearer ${token}`
                    },
                    body: JSON.stringify({
                        title : title.trim(),
                        description: description.trim(),
                        price: price,
                        duration: duration.trim()
                    })
                })
                const data = await response.json()
                if(!response.ok){
                     throw new Error(data.message || "Failed to update Course. Please try again.");
                }
                setSuccess(data.message || 'Course updated successfully')
            }catch(error){
                setError(error.message || "Failed to update Course")
            }finally{
                setLoading(false);
            }
        };
        updateCourse();
    };

    const handleOkay = () => {
        setTitle('')
        setDescription('');
        setPrice('');
        setDuration('');
        setSuccess('');
        navigate('/course')
    };
    
    return(
        <Layout title='Edit Course'>
            <Link className="back-to-your-parent-page" to='/course'>Back to courses Page</Link>
            
            <div className="form-container">
                
                <h2 className="title">Edit this course</h2>
                <p className="subtitle">Kindly make sure all fields are filled in the details</p>
                
                <form onSubmit={handleSubmit}>
                    
                    <div className="form-group">
                        <label htmlFor="title">Title</label>
                        <input type="text" id='title' name='title' value={title} onChange={(e) => {setTitle(e.target.value)}} placeholder="e.g UI/UX" />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <textarea  
                            id="description"
                            name="description"
                            rows={6}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="e.g. about the course">
                        </textarea>
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="price">Price</label>
                        <input type="text" id='price'  name='price' value={price} onChange={(e) => {
                            setPrice(e.target.value)
                        }} placeholder="e.g 230000" />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="duration">Duration</label>
                        <input type="text" id="duration" name='duration' value={duration} onChange={(e) => {setDuration(e.target.value)}} placeholder="e.g 24 weeks" />
                    </div> 
                                       
                    <button type="submit" className="submit-button" disabled={loading}>{loading? <span className="loader"></span> : 'Update Course' }</button>
                
                </form>

                {error &&
                    <div className="error-div">
                        <div className="error-icon"><MdOutlineError/></div>
                        <h3>Error</h3>
                        <p>{error}</p>
                        <hr/>
                        <button onClick={ () => {setError('')}}>Try Again</button>
                    </div>
                }

                {success &&
                    <div className="success-div">
                        <div className="success-icon"><GoCheckCircleFill /></div>
                        <h3>Success</h3>
                        <p>{success}</p>
                        <hr/>
                        <div className="buttons-div">
                            <button onClick={handleOkay} className="okay">Okay</button>
                        </div>
                    </div>
                }
            </div>
    
        </Layout> 
    )
};

export default EditCourse;