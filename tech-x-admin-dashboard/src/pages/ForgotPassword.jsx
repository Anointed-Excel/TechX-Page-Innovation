import { useState, useEffect, useContext } from "react"
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../components/AppContext";
import { AiOutlineMail } from "react-icons/ai";
import { MdOutlineError } from "react-icons/md";
import { GoCheckCircleFill } from "react-icons/go";
import PHOTOS from "../assets/images/images"
const ForgotPassword = () => {
    const baseUrl = useContext(AppContext);
    const navigate = useNavigate();
    const [email, setEmail] = useState('')
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [redirect, setRedirect] = useState(false)
    const [loading, setLoading] = useState(false);

    const handleOkay = () =>{
        setSuccess('')
        setRedirect(true)
    }

    const handleCancel = () => {
        setSuccess('')
    }
   
    useEffect(() => {
        if (redirect) {
            navigate('/admin-reset-password');
        }
    }, [redirect, navigate]);
    
    const handleSubmit = async (event) => {
        event.preventDefault()
        setLoading(true)
        setError("");
        setSuccess("");
        
        if (!email) {
            setError("The email field must not be empty");
            setLoading(false);
            return;
        }
        try{
            const response = await fetch(`${baseUrl}/admin/forgot-password`, {
                method: "POST",
                headers: {
                "Content-Type": "application/json",
                },
                body: JSON.stringify({ email :  email.trim().toLocaleLowerCase() }),
            });
            
            const data = await response.json(); 
            if (!response.ok) {
                throw new Error(data.message || "Failed to send reset password link. Please try again.");
            }
            setSuccess(data.message || "Reset Link has been sent to your email.");
            setLoading(false);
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
                    <p>Enter the email you used to sign up. We'll send you a password reset link.</p>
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
                        
                      <button className="auth-button" disabled={loading}>{loading ? <span className="loader"></span> : 'Get Reset Link'}</button>
                    </form>
                    <Link className="forgot-password" to='/admin-login' >Go to login page</Link>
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
export default ForgotPassword