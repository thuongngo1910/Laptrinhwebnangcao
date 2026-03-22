import axios from 'axios';
import React, { Component } from 'react';

class Signup extends Component {
  constructor(props) {
    super(props);
    this.state = {
      txtUsername: '',
      txtPassword: '',
      txtName: '',
      txtPhone: '',
      txtEmail: ''
    };
  }

  btnSignupClick = (e) => {
    e.preventDefault();

    const username = this.state.txtUsername.trim();
    const password = this.state.txtPassword.trim();
    const name = this.state.txtName.trim();
    const phone = this.state.txtPhone.trim();
    const email = this.state.txtEmail.trim();

    if (username && password && name && phone && email) {
      const account = { username, password, name, phone, email };
      this.apiSignup(account);
    } else {
      alert('Please input username, password, name, phone and email');
    }
  };

  apiSignup(account) {
    axios.post('/api/customer/signup', account).then((res) => {
      const result = res.data;
      alert(result.message);
    });
  }

  render() {
    return (
      <div className="customer-page">
        <section className="section-block">
          <h2 className="section-title">SIGN-UP</h2>

          <div className="auth-wrap">
            <div className="auth-card">
              <form className="auth-form" onSubmit={this.btnSignupClick}>
                <div className="auth-group">
                  <label htmlFor="signup-username">Username</label>
                  <input
                    id="signup-username"
                    type="text"
                    placeholder="Enter username"
                    value={this.state.txtUsername}
                    onChange={(e) => this.setState({ txtUsername: e.target.value })}
                  />
                </div>

                <div className="auth-group">
                  <label htmlFor="signup-password">Password</label>
                  <input
                    id="signup-password"
                    type="password"
                    placeholder="Enter password"
                    value={this.state.txtPassword}
                    onChange={(e) => this.setState({ txtPassword: e.target.value })}
                  />
                </div>

                <div className="auth-group">
                  <label htmlFor="signup-name">Full Name</label>
                  <input
                    id="signup-name"
                    type="text"
                    placeholder="Enter full name"
                    value={this.state.txtName}
                    onChange={(e) => this.setState({ txtName: e.target.value })}
                  />
                </div>

                <div className="auth-group">
                  <label htmlFor="signup-phone">Phone</label>
                  <input
                    id="signup-phone"
                    type="tel"
                    placeholder="Enter phone number"
                    value={this.state.txtPhone}
                    onChange={(e) => this.setState({ txtPhone: e.target.value })}
                  />
                </div>

                <div className="auth-group">
                  <label htmlFor="signup-email">Email</label>
                  <input
                    id="signup-email"
                    type="email"
                    placeholder="Enter email address"
                    value={this.state.txtEmail}
                    onChange={(e) => this.setState({ txtEmail: e.target.value })}
                  />
                </div>

                <button type="submit" className="auth-btn">
                  SIGN-UP
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>
    );
  }
}

export default Signup;