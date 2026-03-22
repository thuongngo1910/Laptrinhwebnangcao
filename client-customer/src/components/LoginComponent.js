import axios from "axios";
import React, { Component } from "react";
import MyContext from "../contexts/MyContext";
import withRouter from "../utils/withRouter";

class Login extends Component {
  static contextType = MyContext;

  constructor(props) {
    super(props);

    this.state = {
      txtUsername: "",
      txtPassword: "",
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
      alert("Please input username and password");
    }
  };

  apiLogin(account) {
    axios.post("/api/customer/login", account).then((res) => {
      const result = res.data;

      if (result.success === true) {
        this.context.setToken(result.token);
        this.context.setCustomer(result.customer);
        this.props.navigate("/home");
      } else {
        alert(result.message);
      }
    });
  }

  render() {
    return (
      <div className="customer-page">
        <section className="section-block">
          <h2 className="section-title">CUSTOMER LOGIN</h2>

          <div className="auth-wrap">
            <div className="auth-card">
              <form className="auth-form" onSubmit={this.btnLoginClick}>
                <div className="auth-group">
                  <label htmlFor="username">Username</label>
                  <input
                    id="username"
                    type="text"
                    placeholder="Enter username"
                    value={this.state.txtUsername}
                    onChange={(e) => this.setState({ txtUsername: e.target.value })}
                  />
                </div>

                <div className="auth-group">
                  <label htmlFor="password">Password</label>
                  <input
                    id="password"
                    type="password"
                    placeholder="Enter password"
                    value={this.state.txtPassword}
                    onChange={(e) => this.setState({ txtPassword: e.target.value })}
                  />
                </div>

                <button type="submit" className="auth-btn">
                  LOGIN
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>
    );
  }
}

export default withRouter(Login);