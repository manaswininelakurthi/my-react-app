import React, { useState } from 'react';
import './ClickEvent.css';

const ClickEvent = () => {
  const [message, setMessage] = useState(''); // Initial state: empty message

  const handleClick = () => {
    setMessage('Button Clicked!'); // Update state on click
  };

  return (
    <div>
      <button className="click-button" onClick={handleClick}>Click Me</button>
      <p className="message">{message}</p> {/* Display the message */}
    </div>
  );
};

export default ClickEvent;