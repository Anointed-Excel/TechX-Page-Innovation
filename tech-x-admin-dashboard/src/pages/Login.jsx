import { useState, useEffect, useContext } from "react"
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../components/AppContext";
import { AiOutlineMail } from "react-icons/ai";
import { IoLockClosed } from "react-icons/io5";
import { MdOutlineError } from "react-icons/md";
import { GoCheckCircleFill } from "react-icons/go";
import { IoEyeOffOutline } from "react-icons/io5";
import { IoEyeOutline } from "react-icons/io5";
import PHOTOS from "../assets/images/images"
const Login = () => {
    const baseUrl = useContext(AppContext);
    const navigate = useNavigate();
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [redirect, setRedirect] = useState(false)
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleOkay = () =>{
        setSuccess('')
        setRedirect(true)
    }

    const handleCancel = () => {
        sessionStorage.removeItem("token");
        setSuccess('')
    }
   
    useEffect(() => {
        if (redirect) {
            navigate('/');
        }
    }, [redirect, navigate]);
    
    const handleSeePassword = () => setShowPassword((prev) => !prev);

    const handleSubmit = async (event) => {
        event.preventDefault()
        setLoading(true)
        setError("");
        setSuccess("");
        
        if (!email || !password) {
            setError("The email and password fields must not be empty");
            setLoading(false);
            return;
        }
        
        try{
            const response = await fetch(`${baseUrl}/admin/login`, {
                method: "POST",
                headers: {
                "Content-Type": "application/json",
                },
                body: JSON.stringify({ email :  email.trim().toLocaleLowerCase(), password : password }),
            });
            
            const data = await response.json(); 
            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }
            
            if (data.token) {
                sessionStorage.setItem("token", data.token)
                setSuccess("Login successful");
                setLoading(false)
            } else {
                setError("Something went wrong. Please try again later.");
                setLoading(false)
            }
        }catch(error){
            setError(error.message || "An error occurred. Please try again.");
            setLoading(false)
        }
    }
    
    return (
        <div className="authentication-page">
            
            <div className="logo-container-1">
                <div className="cirle-design">
                    <img src={PHOTOS.LOGO} alt="tech-x logo" />
                </div>
            </div>
            
            <div className="form-parent">
                
                <div className="form-content">
                    <h2>Hello!</h2>
                    <p>Welcome Admin, what would you like to do today?</p>
                    <form onSubmit={handleSubmit}>
                        <div className="input-container">
                            <AiOutlineMail />
                            <input
                                type="email"
                                name="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Email Address"
                            />
                        </div>
                        <div className="input-container">
                            <span><IoLockClosed /></span>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Password"
                            />
                            <span onClick={handleSeePassword}>{showPassword ? <IoEyeOutline/> : <IoEyeOffOutline/>}</span>
                        </div>
                        
                      <button className="auth-button" disabled={loading}>{loading ? <span className="loader"></span> : 'Login'}</button>
                    </form>
                    <Link className="forgot-password" to='/admin-forgot-password' >Forgot Password?</Link>
                </div>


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
                            <button onClick={handleCancel} className="cancel">Cancel</button>
                            <button onClick={handleOkay} className="okay">Okay</button>
                        </div>
                    </div>
                }
            </div>
            
        </div>
    )
}
export default Login