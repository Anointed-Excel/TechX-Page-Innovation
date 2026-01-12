import { Link } from "react-router-dom";
import Layout from "../components/Layout"
import { PiHeadsetFill } from "react-icons/pi";
import PHOTOS from "../assets/images/images";
const Home = () => {
    return (
        <Layout title="Dashboard Overview">
            
            <hr />
            <h1 className="dashboard-welcome">Welcome, Admin! 🎉</h1>
            <p className="dashboard-subtext">
            The control panel is all yours, let's make some magic happen! ✨  
            </p>
            <p className="dashboard-subtext">
            Ready to roll? Use the links on the sidebar to start managing students, resources, and more. Your dashboard, your rules. 💪
            </p>
            <div className="no-resource">
                <img src={PHOTOS.noResource} alt="no resource available yet" />
            </div>
            <div className="support-container">
                <Link to='/'><PiHeadsetFill/> Support</Link>
            </div>
           
        </Layout>
    )
}

export default Home