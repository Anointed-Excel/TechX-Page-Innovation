import { useState,useEffect,useContext } from "react";
import { Link } from 'react-router-dom'
import Layout from "../components/Layout";
import { AppContext } from "../components/AppContext";
import { CgHomeAlt } from "react-icons/cg";
import { IoIosSearch } from "react-icons/io";
import { MdOutlineCancel } from "react-icons/md";
import { MdCall } from "react-icons/md";
import { FaEnvelope } from "react-icons/fa";
import PHOTOS from "../assets/images/images";
const Afiliates = () => {
    const baseUrl = useContext(AppContext);
    const token = sessionStorage.getItem('token');
    const [affiliates, setAffiliates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [reload, setReload] = useState(false);
    const [error, setError] = useState(null);  
    const [selectedAffiliateId, setSelectedAffiliateId] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const affiliatesPerPage = 20;
    const indexOfLastAffiliate = currentPage * affiliatesPerPage;
    const indexOfFirstAffiliate = indexOfLastAffiliate - affiliatesPerPage;
    const currentAffiliates = affiliates.slice(indexOfFirstAffiliate, indexOfLastAffiliate);
    const [searchTerm, setSearchTerm] = useState("");

    const exportToCSV = () => {
        const headers = ['First Name', 'Last Name', 'Email', 'Phone', 'UserType', 'Location'];
        const rows = affiliates.map(affiliate => [
            affiliate.firstName,
            affiliate.lastName,
            affiliate.email,
            affiliate.phoneNumber,
            affiliate.userType,
            affiliate.location
        ]);
        if (rows.length > 0){
            let csvContent ='data:text/csv;charset=utf-8,' + [headers, ...rows].map(e => e.join(',')).join('\n');
            const encodedUri = encodeURI(csvContent);
            const link = document.createElement('a');
            link.setAttribute('href', encodedUri);
            link.setAttribute('download', 'affiliates.csv');
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }else {
            setError("No affiliates available to export.");
        } 

    };
    
    useEffect( () => {
        const getAffiliate = async () =>{
            setLoading(true);  
            setError(null); 
            try{
                const response = await fetch(`${baseUrl}/marketer`, {
                    method: 'GET',
                    headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                    },
                })
                const data = await response.json()
                if (!response.ok) {
                    throw new Error(data.message || "Failed to load affiliates, please reload.");
                }
                setAffiliates(data.marketers || [])
            }catch(error){
                setError(error.message || "Failed to load affiliates, please reload.");
            }finally{
                setLoading(false);
            }
        }
        getAffiliate()
    },[reload]);
    
    const selectedAffiliate = affiliates.find((a) => a._id === selectedAffiliateId);

    return(
       
        <Layout title='Affiliates'>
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
                            <Link to='/add-affiliate' className="add-affiliate-btn">Add Affiliate</Link>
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

                            <div className="controls-row">
                                    
                                <div className="search-bar">
                                    <IoIosSearch/>
                                    <input
                                        type="search"
                                        placeholder="Search for a student by name or email"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="search-input"
                                    />
                                </div>
  
                            </div>

                            <div className="resource-content">
                                <section className="resource-list-section">

                                    <table className="resource-table" role="grid" aria-label="Affiliates list">
                                        <thead>
                                            <tr>
                                                <th scope="col">Dp</th>
                                                <th scope="col">MARKETER ID</th>
                                                <th scope="col">FIRST NAME</th>
                                                <th scope="col">LAST NAME</th>
                                                <th scope="col">TIER</th>
                                                <th scope="col">PARTNER LEVEL</th>
                                                <th scope="col">DIRECT REFS</th>
                                                <th scope="col">CHILD REFS</th>
                                                <th scope="col">PRO STATUS</th>
                                                <th scope="col">EMAIL</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                           
                                            {affiliates.length > 0 ?
                                                affiliates.map((affiliate) => (
                                                    <tr
                                                    key={affiliate._id}
                                                    className={affiliate._id === selectedAffiliateId ? "selected-row" : ""}
                                                    onClick={() => setSelectedAffiliateId(affiliate._id)}
                                                    tabIndex={0}
                                                    role="row"
                                                    aria-selected={affiliate._id === selectedAffiliateId}
                                                    >

                                                    <td>
                                                        <img
                                                        src={affiliate.image}
                                                        alt={`Avatar of ${affiliate.firstName} ${affiliate.lastName}`}
                                                        className="avatar"
                                                        width={32}
                                                        height={32}
                                                        loading="lazy"
                                                        onError={(e) => {
                                                            e.target.onerror = null;
                                                            e.target.src ='/default.png'
                                                        }}
                                                        />
                                                    </td>
                                                    <td className="font-mono font-bold">{affiliate.marketerId || 'N/A'}</td>
                                                    <td>{affiliate.firstName}</td>
                                                    <td>{affiliate.lastName}</td>
                                                    <td>
                                                        <span className={`tier-badge tier-${affiliate.currentTier || 1}`}>
                                                            Tier {affiliate.currentTier || 1}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <span className={`partner-badge partner-${affiliate.partnerLevel || 'silver'}`}>
                                                            {(affiliate.partnerLevel || 'silver').toUpperCase()}
                                                        </span>
                                                    </td>
                                                    <td className="text-center font-semibold">{affiliate.totalDirectReferrals || 0}</td>
                                                    <td className="text-center font-semibold">{affiliate.totalChildReferrals || 0}</td>
                                                    <td>
                                                        {affiliate.isPRO ?
                                                            <span className="pro-badge">✓ PRO</span> :
                                                            <span className="text-gray-400">-</span>
                                                        }
                                                    </td>
                                                    <td>{affiliate.email.length > 15 ?  affiliate.email.slice(0, 15)+'...' : affiliate.email}</td>
                                                    </tr>
                                                ))
                                                :
                                                <p>There are no Affiliates available yet</p>
                                            }
                                        </tbody>
                                    </table>
                            
                                </section>
                                
                                <section className="resource-details-section" aria-label="Selected affiliate details">
                                    {selectedAffiliate ? (
                                        <div>
                                                                      
                                            <div className="resource-details-header">
                                                <MdOutlineCancel
                                                    className="unselect-button"
                                                    aria-label="unselect student"
                                                    role="button"
                                                    tabIndex={0} 
                                                    onClick={() => {setSelectedAffiliateId('');}}
                                                />
                                            </div>
                                        
                                            <div className="user-profile">
                                                <img
                                                    src={selectedAffiliate.image}
                                                    alt={`Portrait of ${selectedAffiliate.firstName} ${selectedAffiliate.lastName}`}
                                                    className="profile-image"
                                                    loading="lazy"
                                                    onError={(e) => {
                                                        e.target.onerror = null;
                                                        e.target.src = "/default.png";
                                                    }}
                                                />
                                                <h2 className="user-fullname">
                                                    {selectedAffiliate.firstName} {selectedAffiliate.lastName}
                                                </h2>
                                                <p className="user-role">{selectedAffiliate.userType}</p>

                                                {/* NEW: Tier System Info */}
                                                <div className="affiliate-stats" style={{marginTop: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px'}}>
                                                    <div className="stat-row" style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
                                                        <span style={{fontWeight: 'bold'}}>Marketer ID:</span>
                                                        <span style={{fontFamily: 'monospace', fontSize: '16px'}}>{selectedAffiliate.marketerId || 'N/A'}</span>
                                                    </div>
                                                    <div className="stat-row" style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
                                                        <span style={{fontWeight: 'bold'}}>Current Tier:</span>
                                                        <span style={{padding: '4px 12px', backgroundColor: '#007bff', color: 'white', borderRadius: '12px'}}>
                                                            Tier {selectedAffiliate.currentTier || 1}
                                                        </span>
                                                    </div>
                                                    <div className="stat-row" style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
                                                        <span style={{fontWeight: 'bold'}}>Partner Level:</span>
                                                        <span style={{padding: '4px 12px', backgroundColor: selectedAffiliate.partnerLevel === 'platinum' ? '#e5e7eb' : selectedAffiliate.partnerLevel === 'gold' ? '#fbbf24' : '#9ca3af', color: selectedAffiliate.partnerLevel === 'silver' ? 'white' : 'black', borderRadius: '12px'}}>
                                                            {(selectedAffiliate.partnerLevel || 'silver').toUpperCase()}
                                                        </span>
                                                    </div>
                                                    <div className="stat-row" style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
                                                        <span style={{fontWeight: 'bold'}}>PRO Status:</span>
                                                        <span style={{color: selectedAffiliate.isPRO ? '#10b981' : '#6b7280', fontWeight: 'bold'}}>
                                                            {selectedAffiliate.isPRO ? '✓ PRO' : 'Not PRO'}
                                                        </span>
                                                    </div>
                                                    <div className="stat-row" style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
                                                        <span style={{fontWeight: 'bold'}}>Direct Referrals:</span>
                                                        <span style={{fontSize: '18px', fontWeight: 'bold', color: '#007bff'}}>{selectedAffiliate.totalDirectReferrals || 0}</span>
                                                    </div>
                                                    <div className="stat-row" style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
                                                        <span style={{fontWeight: 'bold'}}>Child Marketers:</span>
                                                        <span style={{fontSize: '18px', fontWeight: 'bold', color: '#6366f1'}}>{selectedAffiliate.totalChildReferrals || 0}</span>
                                                    </div>
                                                    <div className="stat-row" style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
                                                        <span style={{fontWeight: 'bold'}}>Wallet Balance:</span>
                                                        <span style={{fontSize: '18px', fontWeight: 'bold', color: '#10b981'}}>₦{(selectedAffiliate.balance || 0).toLocaleString()}</span>
                                                    </div>
                                                    <div className="stat-row" style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
                                                        <span style={{fontWeight: 'bold'}}>Total Commissions:</span>
                                                        <span style={{fontSize: '16px', fontWeight: 'bold'}}>{selectedAffiliate.commissions?.length || 0}</span>
                                                    </div>
                                                </div>

                                                <div className="contact-info" style={{marginTop: '20px'}}>
                                                    <p role="button" aria-label="contact affiliate"><MdCall/> {selectedAffiliate.phoneNumber}</p>
                                                    <p role="button" aria-label="Email affiliate"><a href={`mailto:${selectedAffiliate.email}`} target="_blank" rel="noopener noreferrer"> <FaEnvelope/> {selectedAffiliate.email}</a></p>
                                                </div>
                                                <p className="user-location">{selectedAffiliate.location}</p>
                                            </div>
                            
                                        </div>
                                        ) : 
                                        (<p className="no-selected-user">No Affiliate selected</p>)
                                    }
                                </section>
                            </div>
                        </div>
                    }
                </div>
            }       
        </Layout>
    )
    
}

export default Afiliates