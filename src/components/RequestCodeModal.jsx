import React from 'react';

const RequestCodeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleContactClick = () => {
    onClose();
    // Contact section ke fold/section par scroll karega
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h3 style={styles.title}>Looking for the Source Code? 💻</h3>
        <p style={styles.message}>
          Thank you for your interest in my work! The source code for this project is currently private. 
          If you would like access or want to collaborate, please feel free to reach out directly.
        </p>
        <div style={styles.buttonContainer}>
          <button onClick={handleContactClick} style={styles.primaryBtn}>
            Contact Me 📩
          </button>
          <button onClick={onClose} style={styles.secondaryBtn}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    backdropFilter: 'blur(4px)',
  },
  modal: {
    background: '#1e1e2f',
    color: '#ffffff',
    padding: '24px 32px',
    borderRadius: '12px',
    maxWidth: '450px',
    width: '90%',
    textAlign: 'center',
    boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
  },
  title: {
    margin: '0 0 12px 0',
    fontSize: '20px',
    fontWeight: '600',
  },
  message: {
    fontSize: '14px',
    lineHeight: '1.6',
    color: '#cbd5e1',
    marginBottom: '24px',
  },
  buttonContainer: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'center',
  },
  primaryBtn: {
    background: '#6366f1',
    color: '#ffffff',
    border: 'none',
    padding: '10px 18px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '500',
    fontSize: '14px',
  },
  secondaryBtn: {
    background: 'transparent',
    color: '#94a3b8',
    border: '1px solid #475569',
    padding: '10px 18px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
  },
};

export default RequestCodeModal;