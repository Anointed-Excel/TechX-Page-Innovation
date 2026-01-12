import { useState,useEffect,useContext } from "react";
import { Link } from 'react-router-dom';
import Layout from "../components/Layout";
import { AppContext } from "../components/AppContext";
import { CgHomeAlt } from "react-icons/cg";
import { IoIosSearch } from "react-icons/io";
import { MdOutlineCancel } from "react-icons/md";
import { MdCall } from "react-icons/md";
import { FaEnvelope } from "react-icons/fa";
import PHOTOS from "../assets/images/images";
const Admin = () => {
    const baseUrl = useContext(AppContext);
    const token = sessionStorage.getItem('token');
    const [admins, setAdmins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [reload, setReload] = useState(false);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const adminsPerPage = 20;
    const indexOfLastAdmin = currentPage * adminsPerPage;
    const indexOfFirstAdmin = indexOfLastAdmin - adminsPerPage;
    const currentAdmins = admins.slice(indexOfFirstAdmin, indexOfLastAdmin);
    const [searchTerm, setSearchTerm] = useState("");

    const exportToCSV = () => {
        const headers = ['First Name', 'Last Name', 'Email'];
        const rows = admins.map(admin => [
            admin.firstName,
            admin.lastName,
            admin.email
        ]);
        if (rows.length > 0){
            let csvContent ='data:text/csv;charset=utf-8,' + [headers, ...rows].map(e => e.join(',')).join('\n');
            const encodedUri = encodeURI(csvContent);
            const link = document.createElement('a');
            link.setAttribute('href', encodedUri);
            link.setAttribute('download', 'admins.csv');
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }else {
            setError("No admins available to export.");
        }; 
    };
    
    useEffect( () => {
        const getAdmins = async () =>{
            setLoading(true);  
            setError(null); 
            try{
                const response = await fetch(`${baseUrl}/admin`, {
                    method: 'GET',
                    headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                    },
                })
                const data = await response.json()
                if (!response.ok) {
                    throw new Error(data.message || "Failed to load admins, please reload.");
                }
                setAdmins(data.marketers || [])
            }catch(error){
                setError(error.message || "Failed to load admins, please reload.");
            }finally{
                setLoading(false);
            }
        }
        getAdmins()
    },[reload]);
    
    // const selectedAdmin = admins.find((a) => a._id === selectedAdminId);

    return(
       
        <Layout title='Admins'>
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
                            <Link to='/add-admin' className="add-affiliate-btn">Add Admin</Link>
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

                                    <table className="resource-table" role="grid" aria-label="Admins list">
                                        <thead>
                                            <tr>
                                                <th scope="col">#</th>
                                                <th scope="col">FIRST NAME</th>
                                                <th scope="col">LAST NAME</th>
                                                <th scope="col">EMAIL</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                           
                                            {admins.length > 0 ?
                                                admins.map((admin) => (
                                                    <tr
                                                    key={admin._id}
                                                    onClick={() => setSelectedAdminId(admin._id)}
                                                    tabIndex={0}
                                                    role="row"
                                                    >

                                                    <td>
                                                        
                                                    </td>
                                                    <td>{admin.firstName}</td>
                                                    <td>{admin.lastName}</td>
                                                    <td>{admin.email.length > 8 ?  admin.email.slice(0, 8)+'...' : admin.email }  </td>
                                                    </tr>
                                                ))
                                                :
                                                <p>There are no Admins available yet</p>
                                            }
                                        </tbody>
                                    </table>
                            
                                </section>
                            
                            </div>
                        </div>
                    }
                </div>
            }       
        </Layout>
    )
    
}

export default Admin