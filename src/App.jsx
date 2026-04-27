import React from 'react';
import './App.css';
import logo from './assets/BLimg.jpg';  // make sure this path is correct

class App extends React.Component {

  constructor() {
    super();
    this.state = {
      title: 'hello from Bridgelabz'
    };

    this.url = 'https://www.bridgelabz.com/';
  }

  // handle click
  onClick = (event) => {
    console.log("Image clicked!", event);

    // safer way to open link
    window.open(this.url, "_blank", "noopener,noreferrer");
  };

  render() {
    return (
      <div style={{ textAlign: 'center' }}>
        <h1>{this.state.title}</h1>

        <img
          src={logo}
          onClick={this.onClick}
          alt="Bridgelabz logo"
          style={{
            width: '200px',
            marginTop: '20px',
            cursor: 'pointer'
          }}
        />
      </div>
    );
  }
}

export default App;