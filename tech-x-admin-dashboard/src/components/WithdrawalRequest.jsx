import { useState, useEffect, useContext } from 'react';
import { AppContext } from './AppContext';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { TbUpload } from "react-icons/tb";
import { LuChevronDown } from "react-icons/lu";
import { FaRegCircleQuestion } from "react-icons/fa6";
import { TiTimes } from "react-icons/ti";
import PHOTOS from "../assets/images/images";
const WithdrawalRequest = ({fromUrl, user}) => {
  const baseUrl = useContext(AppContext);
  const token = sessionStorage.getItem('token');
  const [loading, setLoading] = useState(false);
  const [statusLoading, setStatusLoading] = useState(null);
  const [isDeclining, setIsDeclining] = useState(false);
  const [isApproving, setIsApproving] = useState(false);
  const [reload, setReload] = useState(false);
  const [declinePrompt, setDeclinePrompt] = useState(null);
  const [approvePrompt, setApprovePrompt] = useState(null);
  const [error, setError] = useState(null);
  const [requests, setRequests] = useState([]);
  const [selectedWithdrawalRequestId, setSelectedWithdrawalRequestId] = useState('');
  
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    if (isNaN(date)) return 'Invalid Date';
    const options = {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    };
    return date.toLocaleString('en-US', options).replace(',', '').replace(/(\d+)\/(\d+)\/(\d+)/, '$2 $1, $3');
  };
  
  const exportToCSV = () => {
      const headers = ['First Name', 'Last Name', 'Bank Name', 'Account Number', 'Account Name', 'Status'];
      const rows = requests.map(request => [
        `"${request.user.firstName || ''}"`,
        `"${request.user.lastName || ''}"`,
        `"${request.bankName || ''}"`,
        `"${request.accountNumber || ''}"`,
        `"${request.accountName || ''}"`,
        request.status || ''
      ]);
      
      if (rows.length > 0){
          let csvContent ='data:text/csv;charset=utf-8,' + [headers, ...rows].map(e => e.join(',')).join('\n');
          const encodedUri = encodeURI(csvContent);
          const link = document.createElement('a');
          link.setAttribute('href', encodedUri);
          link.setAttribute('download', `${user}_withdrawals.csv`);
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
      } else {
          setError("No Withdrawal available to export.");
      } 
  };

  useEffect( () => {
        const getWithdrawalRequest = async () =>{
            setLoading(true);  
            setError(null);  
            try{
                const response = await fetch(`${baseUrl}${fromUrl}`, {
                    method: 'GET',
                    headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                    },
                })
                const data = await response.json()
                if (!response.ok) {
                    throw new Error(data.message || `Failed to load ${user} withdrawal, please reload.`);
                }
                setRequests(data.data || [])
              
            }catch(error){
                setError(error.message || `Failed to load ${user} withdrawal, please reload.`);
            }finally{
                setLoading(false);
            }
        }
        getWithdrawalRequest()
  },[reload, fromUrl, user,]);

  const handleApprove = async () => {
    setStatusLoading(approvePrompt);
    setIsApproving(true);
    setError(null);
    try{
      const response = await fetch(`${baseUrl}/withdraw/update-status`,{
        method:'PUT',
        headers : {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          withdrawalId: approvePrompt,
          status: 'approved'
        })
      })
      const data = await response.json()
      if (!response.ok){
        throw new Error(data.message || `Failed to update ${user} payment status.`)
      }
      setApprovePrompt('')
      setRequests(prev =>
        prev.map(request =>
          request._id === approvePrompt ? { ...request, status: 'approved' } : request
        )
      );
    }catch(error){
      setError(error.message || `Failed to load ${user} withdrawal, please try again.`);
    }finally{
      setStatusLoading(null);
      setIsApproving(false);
    }
  };

  const handleDecline = async () => {
    setStatusLoading(declinePrompt);
    setIsDeclining(true);
    setError(null);
    try {
      const response = await fetch(`${baseUrl}/withdraw/update-status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          withdrawalId :declinePrompt,
          status: 'rejected'
        })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || `Failed to update ${user} payment status.`);
      }
      setDeclinePrompt('')
      setRequests(prev =>
        prev.map(request =>
          request._id === declinePrompt ? { ...request, status: 'rejected' } : request
        )
      );
    } catch (error) {
      setError(error.message || `Failed to decline ${user} withdrawal, please try again.`);
    } finally {
      setStatusLoading(null);
      setIsDeclining(false);
    }
  };

  const selectedWithdrawalRequest = requests.find((r) => r._id === selectedWithdrawalRequestId); 
  const downloadContent = () => {
    const container = document.getElementById('payment-details-container');
    if (!container || !selectedWithdrawalRequest) {
      alert('Please select a withdrawal request to download.');
      return;
    }
    html2canvas(container, { scale: 2 }).then(canvas => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'in', 'letter');
      const imgWidth = 7.5; // Letter width - margins
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0.5, 0.5, imgWidth, imgHeight);
      pdf.save(`Payment_Details_${selectedWithdrawalRequest.reference || 'unknown'}.pdf`);
    }).catch(error => {
      console.error('PDF generation failed:', error);
      alert('Failed to generate PDF. Please try again.');
    });
  };
  return (
    <div className='withdrawal-payment-details-container'>
      {error ?
      
        <div className="no-resource-yet">
          <img src={PHOTOS.errorImg} alt="error image" />
          <p>{error}</p>
          <button className="reload-button" onClick={() => setReload(prev => !prev)}>Reload</button>
        </div> 
      :
        <>
          <div className="withdrawal-container">
            {loading ? 
                    
              <div className="no-resource-yet">
                <span className="loader"></span>
                <p className="text-[25px]">Loading...</p>
              </div>
              :
              <div className="withdrawal-request">
                
                <div className="actions-buttons">
                  <button onClick={exportToCSV}>Export <TbUpload /></button>
                </div>
                
                <table>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Name</th>
                      <th>Bank</th>
                      <th>Account Number</th>
                      <th>Account Name</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {requests.length > 0 ?
                      requests.map((request, index) => (
                        <tr key={request._id}>
                          <td>{index + 1}</td>
                          <td className='view-delete-container'>{request.user.firstName} {request.user.lastName}
                            <div className='view-delete'>
                              <button className="view" onClick={ () => {
                                setSelectedWithdrawalRequestId(request._id)
                              }}>View</button>
                              {/* |
                              <button className="delete" dataid={request._id}>Delete</button> */}
                            </div>
                          </td>
                          <td>{request.bankName}</td>
                          <td>{request.accountNumber}</td>
                          <td>{request.accountName}</td>
                          <td>{request.amount}</td>
                          <td>
                            <span className={`status ${request.status.toLowerCase()}`}>{request.status}</span>
                          </td>
                          <td className={`action-parent ${statusLoading === request._id && 'isprocessing'}`}>
                            {(request.status.toLowerCase() !== 'approved' && request.status.toLowerCase() !== 'rejected' ) &&
                            <>
                              <button className={`action-button ${(request.status.toLowerCase() === 'approved') && 'fade-away' }`} disabled={request.status.toLowerCase() === 'approved'}>{statusLoading === request._id ? <span className='loader'></span> : 'Action'}<LuChevronDown /></button>
                              <div className='action-dropdown'>
                                <ul>
                                  <li role='button' onClick={() => setApprovePrompt(request._id)}>Approve</li>
                                  <li role='button' onClick={() => setDeclinePrompt(request._id)}>Decline</li>
                                  </ul>
                              </div> 
                            </>
                            }
                              
                          </td>
                        </tr>
                      ))
                      :
                      <tr><td colSpan={8}>
                        There is no withdrawal request
                      </td>
                        </tr>
                    }
                  </tbody>
                </table>
                
              </div>
            }
          </div>
          
          {selectedWithdrawalRequest && 
            <div className="payment-details-container">
              <div className='payment-details-parent'>
                <div className="payment-details-actions">
                    <button onClick={downloadContent} className="action-button">Download</button>
                    <TiTimes onClick={ () => {setSelectedWithdrawalRequestId('')}}/>
                </div>
                
                <div id="payment-details-container">
                  
                    <div className="payment-details-header">
                        <h1>{selectedWithdrawalRequest.firstName} {selectedWithdrawalRequest.lastName}</h1>
                        <div className="payment-info">
                            <p>Date <strong>{formatDate(selectedWithdrawalRequest.requestedAt)}</strong></p>
                            {/* <p>Payment <strong>Part</strong></p> */}
                            <p>Status <strong className={`${selectedWithdrawalRequest.status}`}>{selectedWithdrawalRequest.status}</strong>
                            </p>
                        </div>
                    </div>
                    
                    <section className="payment-full-info-section">
                        <div className="billing-info">
                        <h2>Billing Information</h2>
                        {/* <p><strong>Lagos</strong></p> */}
                        {/* <p>Ifako Stadium, Opp. Access Bank.</p> */}
                        <p>Email: <a href={`mailto:${selectedWithdrawalRequest.user.email}`} target="_blank">{selectedWithdrawalRequest.user.email}</a></p>
                        {/* <p>Phone: <a href="javascript:void(0)">+234</a></p> */}
                        </div>
                        
                        <div className="customer-info">
                        <h2>Customer Account Details</h2>
                        <p><strong>Bank: </strong>{selectedWithdrawalRequest.bankName}</p>
                        <p><strong>Bank Name: </strong>{selectedWithdrawalRequest.accountName}</p>
                        <p><strong>Account Number: </strong>{selectedWithdrawalRequest.accountNumber}</p>
                        </div>
                    </section>
                  
                    <section className="payments-order-details">
                        <h2>Order Details</h2>
                        <table>
                        <thead>
                            <tr>
                            <th>#</th>
                            <th>Product</th>
                            <th>Reference ID</th>
                            <th>Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                            <td>1</td>
                            <td>{user} Withdrawal</td>
                            <td>{selectedWithdrawalRequest.reference}</td>
                            <td>₦{selectedWithdrawalRequest.amount}</td>
                            </tr>
                        </tbody>
                        </table>
                        
                        <div className="total-amount-of-order">
                        <p className="total">Total: ₦{selectedWithdrawalRequest.amount}</p>
                        </div>
                    </section>
                    
                </div>
                    
                {(selectedWithdrawalRequest.status.toLowerCase() !== 'approved' && selectedWithdrawalRequest.status.toLowerCase() !== 'rejected' ) &&
                  <div className="approve-button-containers">
                      <button onClick={() => setDeclinePrompt(selectedWithdrawalRequest._id)} >Decline Payment</button>
                      <button onClick={() => setApprovePrompt(selectedWithdrawalRequest._id)}>Approve Payment</button>
                  </div>
                }
            </div>
            </div>
          }
          
          {declinePrompt &&
            <div className="prompt-div">
              <div className="prompt-icon"><FaRegCircleQuestion /></div>
              <h3>Sure?</h3>
              <p>Are you sure you want to decline this withdrawal request?</p>
              <hr/>
              <div className="buttons-div">
                  <button onClick={() => {setDeclinePrompt(null);}} className="cancel">Cancel</button>
                  <button onClick={handleDecline} className="okay" disabled={isDeclining}>
                      {isDeclining ? 'Declining...' : 'Yes, Decline'}
                  </button>
              </div>
            </div>
          }

          {approvePrompt &&
            <div className="prompt-div">
              <div className="prompt-icon"><FaRegCircleQuestion /></div>
              <h3>Sure?</h3>
              <p>Are you sure you want to approve this withdrawal request?</p>
              <hr/>
              <div className="buttons-div">
                  <button onClick={() => {setApprovePrompt(null);}} className="cancel">Cancel</button>
                  <button onClick={handleApprove} className="okay" disabled={isApproving}>
                      {isApproving ? 'Approving...' : 'Yes, Approve'}
                  </button>
              </div>
            </div>
          }
        </>
      }
    </div>
  );
};

export default WithdrawalRequest;
