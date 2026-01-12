import { Link } from "react-router-dom";
import PHOTOS from '../assets/images/images'
const NotFound = () => {
    return(
        <div className="not-found-container">
            
            <div className="not-found-logo">
                <Link to='/' className="not-found-logo-link">
                    <img src={PHOTOS.LOGO} alt="logo" />
                </Link>
                
            </div>
            
            <div className="not-found-parent">
                
                <div className="not-found-content">
                    <h1>404</h1>
                    <h2>Oops!<br/> Page Not Found</h2>
                    <p className="detail-message">The page you're looking for must have gone on vacation, taken a coffee break, or never existed in the first place. We suggest you back to home.</p>
                    <Link to='/' className="navigate">Back to Home</Link>
                </div>
                
                <div className="not-found-img">
                    <img src={PHOTOS.notFound} alt="not-found-img" />
                </div>
                
            </div>
        </div>
    )
}

export default NotFound;