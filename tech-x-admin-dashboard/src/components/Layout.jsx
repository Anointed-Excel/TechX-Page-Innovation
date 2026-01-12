import { useEffect, useState, useRef } from "react";
import { NavLink, Link , useNavigate} from "react-router-dom"
import { MdOutlineTab } from "react-icons/md";
import { FaUserFriends } from "react-icons/fa";
import { FaBook } from "react-icons/fa";
import { TbInvoice } from "react-icons/tb";
import { BiLogOut } from "react-icons/bi";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa6";
import { IoMdNotificationsOutline } from "react-icons/io";
import { IoIosSearch } from "react-icons/io";
import { TbReload } from "react-icons/tb";
import { BsThreeDotsVertical } from "react-icons/bs";

import PHOTOS from "../assets/images/images";

const Layout = ({children, title}) => {
    const navigate = useNavigate();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isOpen, setIsOpen] = useState(false);
    const [isSubLinkOpen, setIsSubLinkOpen] = useState(false);
    const menuRef = useRef(null);

    const handleLogOut = () => {
        const sessionToken = sessionStorage.removeItem("token");
        if (sessionToken){
            navigate("/admin-login", { replace: true });
        }else{
            navigate("/admin-login", { replace: true });
        }
    };

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    const toggler = () =>{
        setIsOpen(prev => !prev);
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
        if (menuRef.current && !menuRef.current.contains(event.target)) {
            setIsOpen(false);
        }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const refreshWindow = () => {
        window.location.reload();
    }

    return(
        <div className="parent-container">

            <div className={`side-bar ${isSidebarOpen ? 'expanded' : 'collapsed'}`}>
                    <div className="logo-container">
                        <Link to="/" className="nav-description"><img src={PHOTOS.LOGO} alt="tech-x logo" /></Link>
                        <button className="sidebar-toggler" onClick={toggleSidebar}> {isSidebarOpen ? <GiHamburgerMenu className="toggle-icon" /> : <FaArrowRightLong  className="toggle-icon"/> }</button>
                    </div>
                    <ul className="navs-container">
                        <li><NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}><MdOutlineTab className="nav-icon"/><span className="nav-description">Dashboard</span>
                        </NavLink></li>
                        <li className="user-menu" >
                            <div className='menu-item'><TbInvoice className="nav-icon"/><span className="nav-description">Payments</span></div>   
                            <ul className="sub-links-container">
                                <li className="sub-links"><NavLink to='/student-withdrawal-request' className={({ isActive }) => isActive ? 'active' : ''}>Student Payments </NavLink></li>
                                <li className="sub-links"><NavLink to='/affiliate-withdrawal-request' className={({ isActive }) => isActive ? 'active' : ''}>Affiliate Payments</NavLink></li>
                            </ul>          
                        </li>
                        <li className="user-menu" >
                            <div className='menu-item'><FaBook className="nav-icon"/><span className="nav-description">Courses</span></div>   
                            <ul className="sub-links-container">
                                <li className="sub-links"><NavLink to='/course' className={({ isActive }) => isActive ? 'active' : ''}>Get all Courses</NavLink></li>
                                <li className="sub-links"><NavLink to='/add-course' className={({ isActive }) => isActive ? 'active' : ''}>Add Courses</NavLink></li>        
                            </ul>          
                        </li>
                        <li className="user-menu" >
                            <div className='menu-item'><FaUserFriends className="nav-icon"/><span className="nav-description">Users</span></div>   
                            <ul className="sub-links-container">
                                <li className="sub-links"><NavLink to='/student' className={({ isActive }) => isActive ? 'active' : ''}>Student</NavLink></li>
                                <li className="sub-links"><NavLink to='/affiliate' className={({ isActive }) => isActive ? 'active' : ''}>Affiliates</NavLink></li>
                                <li className="sub-links"><NavLink to='/admin' className={({ isActive }) => isActive ? 'active' : ''}>Admin</NavLink></li>        
                            </ul>          
                        </li>
                        <li><NavLink role='button' to='javascript:void(0)' onClick={handleLogOut} className={({ isActive }) => isActive ? 'active' : ''}><BiLogOut className="nav-icon"/>
                            <span className="nav-description">Logout</span></NavLink>
                        </li>
                    </ul>
            </div>
            
            <div className={`main-content ${isSidebarOpen ? 'expanded' : 'collapsed'}`}>
                <div className="header">
                    <h3>{title}</h3>
                    <div>
                        <Link to="/add-student" className="add-student-button">Add Student < FaPlus className="plus-icon"/> </Link>
                        <Link className="notification-link"> <IoMdNotificationsOutline className="icon"/> </Link>
                        <button className="search-button"> <IoIosSearch className="icon"/> </button>
                    </div>
                </div>

                <div className="sub-header">
                    <button className="refresh-button" onClick={refreshWindow}>Refresh <TbReload className="icon"/> </button>  
                    <div className="menu-parent" ref={menuRef}>
                        <button className="menu-button" onClick={toggler}> <BsThreeDotsVertical className="icon"/></button>
                        {isOpen &&
                            <div className="dropdown-container">
                                <ul className="dropdown-menu">
                                    <li className="dropdown-item"><Link to='javascript:void(0)' role="button" onClick={handleLogOut}>Log out</Link></li>
                                </ul>
                            </div>
                        }
                    </div>
                </div>
                
                <div className="dynamin-content">
                    {children}
                </div>
                
            </div>

        </div>
    )
}
export default Layout;