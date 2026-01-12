import { useState,useContext } from "react"
import { Link } from "react-router-dom";
import { AppContext } from "../components/AppContext";
import { MdOutlineError } from "react-icons/md";
import { GoCheckCircleFill } from "react-icons/go";
import Layout from "../components/Layout"
const AddAdmin = () => {
    const baseUrl = useContext(AppContext)
    const token = sessionStorage.getItem('token')
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);
    
    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true);
        setError("");
        setSuccess("");

        if (!(firstName && lastName && email && password && confirmPassword)){
            setLoading(false);
            setError("All fields must be filled.");
            return;
        };
        
        if (password !== confirmPassword) {
            setLoading(false);
            setError('Password must match confirm password');
            return;
        };

        if (password.length < 8) {
            setLoading(false);
            setError("Password must be at least 8 characters long");
            return;
        };
        
        const submitAdmin= async () => {
            try{
                const response = await fetch(`${baseUrl}/admin/create-admin`, {
                    method:'POST',
                    headers:{
                        'Content-Type':'application/json',
                        'Authorization':`Bearer ${token}`
                    },
                    body: JSON.stringify({
                        firstName : firstName.trim(),
                        lastName: lastName.trim(),
                        email: email.trim(),
                        password: password.trim(),
                        confirmPassword: confirmPassword.trim(),
                    })
                })
                const data = await response.json()
                if(!response.ok){
                     throw new Error(data.message || "Failed to add Admin. Please try again.");
                }
                setSuccess(data.message || 'Admin added successfully')
                
            }catch(error){
                setError(error.message || 'Failed to add Admin')
            }finally{
                setLoading(false);
            }
        };
        
        submitAdmin();
    }

    const handleOkay = () => {
        // clear form values
        setSuccess('')
        setFirstName('');
        setLastName('');
        setEmail('');
        setPassword('');
        setConfirmPassword('');
    };
    
    return(
        <Layout title='Add Admin'>
            <Link className="back-to-your-parent-page" to='/admin'>Back to admin Page</Link>
            
            <div className="form-container">
                <h2 className="title">Create an admin account</h2>
                <p className="subtitle">Kindly fill in the details</p>
                
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="firstname">First Name</label>
                        <input type="text" id='firstname' name='firstname' value={firstName} onChange={(e) => {setFirstName(e.target.value)}} placeholder="e.g Emmanuel" />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="lastnme">Last Name</label>
                        <input type="text" id='lastname' name='lastname' value={lastName} onChange={(e) => {
                            setLastName(e.target.value)
                        }} placeholder="e.g David" />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id='email'  name='email' value={email} onChange={(e) => {
                            setEmail(e.target.value)
                        }} placeholder="e.g hillspec@gmail.com" />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" name='password' value={password} onChange={(e) => {setPassword(e.target.value)}} placeholder="Password" />
                        <span className="password-warning">Password must be at least 8 characters Long</span>
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="confirm-password">Confirm Password </label>
                        <input type="password" id='confirm-password' name='confirm-password' value={confirmPassword} onChange={(e) => {setConfirmPassword(e.target.value)}} placeholder="Confirm Password" />
                        <span className="password-warning">Confirm Password must be the same as password</span>
                    </div>
                    
                    <button type="submit" className="submit-button" disabled={loading}>{loading? <span className="loader"></span> : 'Add Admin' }</button>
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

export default AddAdmin