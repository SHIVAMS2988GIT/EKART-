// /src/components/ReceiptModal.jsx
import React from 'react';

// Basic modal styling
const modalStyles = {
  position: 'fixed',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  backgroundColor: 'white',
  padding: '2rem',
  border: '1px solid #ccc',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  zIndex: 1000,
};

const overlayStyles = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0,0,0,0.5)',
  zIndex: 999,
};

const ReceiptModal = ({ receipt, onClose }) => {
  return (
    <>
      <div style={overlayStyles} onClick={onClose} />
      <div style={modalStyles}>
        <h2>Thank You for Your Order!</h2>
        <p><strong>Receipt ID:</strong> {receipt.receiptId}</p>
        <p><strong>Timestamp:</strong> {new Date(receipt.timestamp).toLocaleString()}</p>
        <p><strong>Total Paid:</strong> ${receipt.total}</p>
        <h3>Items:</h3>
        <ul>
          {receipt.items.map(item => (
            <li key={item.id}>
              {item.name} (Qty: {item.qty})
            </li>
          ))}
        </ul>
        <button onClick={onClose}>Close</button>
      </div>
    </>
  );
};

export default ReceiptModal;