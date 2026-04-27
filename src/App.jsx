import React from 'react';
import './App.css';
import logo from './assets/BLimg.jpg'; // make sure this path is correct

class App extends React.Component {
  constructor() {
    super();
    this.state = {
      title: 'hello from Bridgelabz'
    };
  }

  render() {
    return (
      <div style={{ textAlign: 'center' }}>
        <h1>{this.state.title}</h1>

        {/* Add width so image is visible properly */}
        <img
          src={logo}
          alt="Bridgelabz logo"
          style={{ width: '200px', marginTop: '20px' }}
        />
      </div>
    );
  }
}

export default App;