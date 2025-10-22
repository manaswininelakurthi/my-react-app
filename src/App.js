import React from 'react';
import ClickEvent from './basics/ClickEvent'; // Import the component
import './App.css'; // Keep default App.css if needed

function App() {
  return (
    <div className="App">
      <h1>Click Event Demo</h1>
      <ClickEvent /> {/* Render the component */}
    </div>
  );
}

export default App;