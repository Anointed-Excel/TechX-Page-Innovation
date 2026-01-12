import { useState, useEffect, useContext } from "react"
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../components/AppContext";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { IoLockClosed } from "react-icons/io5";
import { MdOutlineError } from "react-icons/md";
import { GoCheckCircleFill } from "react-icons/go";
import { IoEyeOffOutline } from "react-icons/io5";
import { IoEyeOutline } from "react-icons/io5";
import PHOTOS from "../assets/images/images"
const ResetPassword = () => {
    const baseUrl = useContext(AppContext);
    const navigate = useNavigate();
    const [resetLink, setResetLink] = useState('')
    const [newPassword, setNewPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [redirect, setRedirect] = useState(false)
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    
    const handleOkay = () =>{
        setSuccess('')
        setRedirect(true)
    }

    useEffect(() => {
        if (redirect) {
            navigate('/admin-login');
        }
    }, [redirect, navigate]);
    
    const handleSeePassword = () => setShowPassword((prev) => !prev);

    const handleSubmit = async (event) => {
        event.preventDefault()
        setLoading(true)
        setError("");
        setSuccess("");
        
        if (!resetLink || !newPassword || !confirmPassword) {
            setError("All fields must not be empty");
            setLoading(false);
            return;
        }; 
        try{
            const response = await fetch(`${baseUrl}/admin/reset-password/${resetLink}`, {
                method: "POST",
                headers: {
                "Content-Type": "application/json",
                },
                body: JSON.stringify({ newPassword : newPassword, confirmPassword : confirmPassword }),
            });
            const data = await response.json(); 
            if (!response.ok) {
                throw new Error(data.message || "Reset Password failed");
            };
            setSuccess(data.message || "Password reset successfully");
            setLoading(false)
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
                            <IoIosInformationCircleOutline />
                            <input
                                type="text"
                                name="link"
                                value={resetLink}
                                onChange={(e) => setResetLink(e.target.value)}
                                placeholder="Reset Link"
                            />
                        </div>
                        <div className="input-container">
                            <span><IoLockClosed /></span>
                            <input
                                 type={showPassword ? 'text' : 'password'}
                                name="new-password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                placeholder="New Password"
                            />
                            <span onClick={handleSeePassword}>{showPassword ? <IoEyeOutline/> : <IoEyeOffOutline/>}</span>
                        </div>
                        <div className="input-container">
                            <span><IoLockClosed /></span>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="confirm-password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Confirm Password"
                            />
                            <span onClick={handleSeePassword}>{showPassword ? <IoEyeOutline/> : <IoEyeOffOutline/>}</span>
                        </div>
                        <button className="auth-button" disabled={loading}>{loading ? <span className="loader"></span> : 'Reset Password'}</button>
                    </form>
                    <Link className="forgot-password" to='/admin-forgot-password' >Resend Link?</Link>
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
                            <button onClick={handleOkay} className="okay">Okay</button>
                        </div>
                    </div>
                }
            </div>
            
        </div>
    )
}
export default ResetPassword