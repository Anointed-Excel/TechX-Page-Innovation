import { useState, useEffect, useRef, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { AppContext } from '../components/AppContext';
import VerificationMessage from '../components/VerificationMessage';
import PHOTOS from '../assets/images/images';

const Verification = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { email, userType, fromUrl } = location.state || {};
  const baseUrl = useContext(AppContext);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [status, setStatus] = useState(null); // null, 'success', 'failed', 'expired', 'resend'
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(false);
  const inputRefs = useRef([]);

  
  useEffect(() => {
    if (!email || !userType || !fromUrl) {
      setStatus('failed');
      setMessage('Something went wrong. Please tell the student or affiliate to login themselve');
      setTimeout(() => navigate('/add-student'), 10000);
    }
  }, [email, userType, fromUrl, navigate]);

  // Handle OTP input changes
  const handleChange = (e, index) => {
    const value = e.target.value;
    if (/^\d*$/.test(value) && value.length <= 1) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 3) {
        inputRefs.current[index + 1].focus();
      }
      if (!value && index > 0 && e.key === 'Backspace') {
        inputRefs.current[index - 1].focus();
      }
    }
  };

  const handleVerify = async () => {
    if (otp.some(digit => !digit)) {
      setStatus('failed');
      setMessage('Please enter all OTP digits.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${baseUrl}/auth/verify-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          otp: otp.join(''),
          userType,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        const errorMsg = data.message || data.error || 'Unknown error';
        if (data.message?.includes('expired') || response.status === 401) {
          setStatus('expired');
          setMessage(errorMsg || 'Verification token has expired.');
        } else {
          setStatus('failed');
          setMessage(errorMsg || 'Verification failed!');
        }
        return;
      }

      setStatus('success');
      const userTypeLower = userType?.toLowerCase().trim();
      setMessage(
        data.message ||
          (userTypeLower === 'student'
            ? 'Successfully added student.'
            : 'Successfully added affiliate.')
      );
      
    } catch (error) {
      setStatus('failed');
      setMessage(error.message || 'An error occurred during verification.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendCooldown || !email || !userType) {
      setStatus('failed');
      setMessage(!email || !userType ? 'Invalid email or user type.' : 'Please wait before resending.');
      return;
    }

    setLoading(true);
    setResendCooldown(true);
    try {
      const response = await fetch(`${baseUrl}/auth/resend-verification`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, userType }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to resend OTP.');
      }

      setStatus('resend');
      setMessage(data.message || 'A new OTP has been sent to your email.');
      setOtp(['', '', '', '']);
      inputRefs.current[0].focus();
    } catch (error) {
      setStatus('failed');
      setMessage(error.message || 'Failed to resend OTP.');
    } finally {
      setLoading(false);
      setTimeout(() => setResendCooldown(false), 30000); // 30s cooldown
    }
  };
  
  const handleTryAgain = () => {
    setStatus(null);
    setMessage('');
    setOtp(['', '', '', '']);
    inputRefs.current[0].focus();
  };

  // Render the appropriate VerificationMessage based on status
  const renderVerificationMessage = () => {
    switch (status) {
      case 'success':
        return (
          <VerificationMessage
            src={PHOTOS.verifyDone}
            alt="Illustration of person and mail-box showing to done"
            headerMessage={`Successfully added ${userType?.toLowerCase().trim() || 'user'}.`}
            bodyMessage={message}
          >
            <button
              className="verification-message-button"
              onClick={() => navigate(fromUrl)}
              aria-label={`Go to ${userType?.toLowerCase().trim() || 'user'} page`}
            >
              Okay
            </button>
          </VerificationMessage>
        );
      case 'failed':
        return (
          <VerificationMessage
            src={PHOTOS.verifyFailed}
            alt="Illustration of person checking failed verification"
            headerMessage="Verification failed!"
            bodyMessage={message}
          >
            <button
              className="verification-message-button"
              onClick={handleTryAgain}
              aria-label="Try verification again"
            >
              Try again
            </button>
          </VerificationMessage>
        );
      case 'expired':
        return (
          <VerificationMessage
            src={PHOTOS.verifyExpired}
            alt="Illustration of person checking a new token that was sent to their mail-box"
            headerMessage="Verification token has expired"
            bodyMessage={message}
          >
            <button
              className="verification-message-button"
              onClick={handleResend}
              aria-label="Resend verification email"
              disabled={resendCooldown}
            >
              Resend Email
            </button>
          </VerificationMessage>
        );
      case 'resend':
        return (
          <VerificationMessage
            src={PHOTOS.verifyIcon}
            alt="Illustration of OTP resend confirmation"
            headerMessage="OTP Resent"
            bodyMessage={message}
          >
            <button
              className="verification-message-button"
              onClick={handleTryAgain}
              aria-label="Dismiss resend confirmation"
            >
              Okay
            </button>
          </VerificationMessage>
        );
      default:
        return null;
    }
  };

  return (
    <Layout title="Verify OTP">
        {status === null ?
            (
                <div className="verification-content">
                    <img src={PHOTOS.verifyIcon} alt="Verification icon" />
                    <h1>Verification</h1>
                    <p className="kind-message">Kindly enter the OTP sent to your email address</p>
                    <div className="otp-inputs">
                    {otp.map((digit, index) => (
                        <input
                        type="text"
                        name="otp-input"
                        maxLength="1"
                        value={digit}
                        onChange={(e) => handleChange(e, index)}
                        onKeyDown={(e) => handleChange(e, index)}
                        key={index}
                        ref={(el) => (inputRefs.current[index] = el)}
                        aria-label={`OTP digit ${index + 1}`}
                        disabled={loading}
                        className={digit ? '' : 'empty'} // Highlight empty inputs
                        />
                    ))}
                    </div>
                    <p className="resend-text">
                    Didn't get OTP?{' '}
                    <button
                        onClick={handleResend}
                        disabled={loading || resendCooldown}
                        className="resend-button"
                        aria-label="Resend OTP"
                    >
                        {resendCooldown ? 'Wait 30s' : 'Resend'}
                    </button>
                    </p>
                    <button
                    className="verify-button"
                    onClick={handleVerify}
                    disabled={loading || otp.some(digit => !digit)}
                    aria-busy={loading}
                    aria-label="Verify OTP"
                    >
                    {loading ? <span className='loader'></span> : 'Verify'}
                    </button>
                </div>
            )
        :
            (renderVerificationMessage())
        }
    </Layout>
  );
};

export default Verification;