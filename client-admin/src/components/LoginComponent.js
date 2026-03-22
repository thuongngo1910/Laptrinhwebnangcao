import axios from 'axios';
import React, { Component } from 'react';
import MyContext from '../contexts/MyContext';

class Login extends Component {
  static contextType = MyContext;

  constructor(props) {
    super(props);
    this.state = {
      txtUsername: '',
      txtPassword: '',
    };
  }

  btnLoginClick = (e) => {
    e.preventDefault();

    const username = this.state.txtUsername.trim();
    const password = this.state.txtPassword.trim();

    if (username && password) {
      const account = { username, password };
      this.apiLogin(account);
    } else {
      alert('Please input username and password');
    }
  };

  apiLogin(account) {
    axios.post('/api/admin/login', account).then((res) => {
      const result = res.data;
      if (result.success === true) {
        this.context.setToken(result.token);
        this.context.setUsername(account.username);
      } else {
        alert(result.message);
      }
    });
  }

  render() {
    if (this.context.token === '') {
      return (
        <div className="admin-auth-page">
          <div className="admin-auth-card">
            <h2 className="admin-auth-title">ADMIN LOGIN</h2>

            <form className="admin-auth-form" onSubmit={this.btnLoginClick}>
              <div className="admin-auth-group">
                <label htmlFor="admin-username">Username</label>
                <input
                  id="admin-username"
                  type="text"
                  placeholder="Enter username"
                  value={this.state.txtUsername}
                  onChange={(e) =>
                    this.setState({ txtUsername: e.target.value })
                  }
                />
              </div>

              <div className="admin-auth-group">
                <label htmlFor="admin-password">Password</label>
                <input
                  id="admin-password"
                  type="password"
                  placeholder="Enter password"
                  value={this.state.txtPassword}
                  onChange={(e) =>
                    this.setState({ txtPassword: e.target.value })
                  }
                />
              </div>

              <button type="submit" className="admin-auth-btn">
                LOGIN
              </button>
            </form>
          </div>
        </div>
      );
    }

    return <div />;
  }
}

export default Login;