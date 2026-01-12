const VerificationMessage = ({ children, src, alt, headerMessage, bodyMessage, }) => {
  return (
    <div className="verification-message-container">
      <h1 className="verification-title">{headerMessage}</h1>
      <img
        src={src}
        alt={alt}
        className="verification-image"
      />
      <p className="verification-message">
        {bodyMessage}
      </p>
      {children}
    </div>
  );
};

export default VerificationMessage;

