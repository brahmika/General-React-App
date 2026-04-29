import React from 'react';
import './App.css';
import logo from './assets/BLimg.jpg';

class App extends React.Component {

  url = 'https://www.bridgelabz.com/';

  constructor() {
    super()
    this.state = {
      userName: '',
      nameError: ''
    }
  }

  onClick = ($event) => {
    window.open(this.url, "_blank");
  }

  onNameChange = (event) => {
    const nameRegex = RegExp('^[A-Z]{1}[a-zA-Z\\s]{2,}$');
    this.setState({ userName: event.target.value })
    if (nameRegex.test(event.target.value)) {
      this.setState({ nameError: '' })
    } else {
      this.setState({ nameError: 'Name is Incorrect' })
    }
  }

  render() {
    return (
      <div className="app-container">
        <h1>Hello {this.state.userName} from BridgeLabz</h1>
        <img src={logo} onClick={this.onClick}
          alt="The Bridgelabz logo: a Bridge to Employment through lab works" />
        <input onChange={this.onNameChange} placeholder="Enter your name" />
        <span className="error-output">{this.state.nameError}</span>

        <div className="content-section">
          <p>At BridgeLabz, we're a community of</p>
          <ul>
            <li>technologists</li>
            <li>thinkers</li>
            <li>builders</li>
          </ul>
          <p>
            Working together to keep the Tech Employability of Engineers alive and
            accessible, so Tech Companies worldwide can get contributors and
            creators for Technology Solutions. We believe this act of human
            collaboration across an employability platform is essential to individual
            growth and our collective future.
          </p>
          <p>
            To Know about us, visit <a href="https://bridgelabz.com" target="_blank" rel="noreferrer">BridgeLabz</a> to
            learn even more about our mission i.e. <strong>Employability to all</strong>.
          </p>
        </div>
      </div>
    );
  }
}

export default App;