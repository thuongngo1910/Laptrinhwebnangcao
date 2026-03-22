import axios from "axios";
import React, { Component } from "react";
import { Navigate } from "react-router-dom";
import MyContext from "../contexts/MyContext";

class Myprofile extends Component {
  static contextType = MyContext;

  constructor(props) {
    super(props);

    this.state = {
      txtUsername: "",
      txtPassword: "",
      txtName: "",
      txtPhone: "",
      txtEmail: "",
    };
  }

  componentDidMount() {
    if (this.context.customer) {
      this.setState({
        txtUsername: this.context.customer.username || "",
        txtPassword: this.context.customer.password || "",
        txtName: this.context.customer.name || "",
        txtPhone: this.context.customer.phone || "",
        txtEmail: this.context.customer.email || "",
      });
    }
  }

  btnUpdateClick = (e) => {
    e.preventDefault();

    const username = this.state.txtUsername.trim();
    const password = this.state.txtPassword.trim();
    const name = this.state.txtName.trim();
    const phone = this.state.txtPhone.trim();
    const email = this.state.txtEmail.trim();

    if (username && password && name && phone && email) {
      const customer = {
        username,
        password,
        name,
        phone,
        email,
      };

      this.apiPutCustomer(this.context.customer._id, customer);
    } else {
      alert("Please input username, password, name, phone and email");
    }
  };

  apiPutCustomer(id, customer) {
    const config = {
      headers: { "x-access-token": this.context.token },
    };

    axios.put("/api/customer/customers/" + id, customer, config).then((res) => {
      const result = res.data;

      if (result) {
        alert("Profile updated successfully!");
        this.context.setCustomer(result);

        this.setState({
          txtUsername: result.username || "",
          txtPassword: result.password || "",
          txtName: result.name || "",
          txtPhone: result.phone || "",
          txtEmail: result.email || "",
        });
      } else {
        alert("Update failed!");
      }
    });
  }

  render() {
    if (this.context.token === "") {
      return <Navigate replace to="/login" />;
    }

    return (
      <div className="customer-page">
        <section className="section-block">
          <h2 className="section-title">MY PROFILE</h2>

          <div className="auth-wrap">
            <div className="auth-card">
              <form className="auth-form" onSubmit={this.btnUpdateClick}>
                <div className="auth-group">
                  <label htmlFor="profile-username">Username</label>
                  <input
                    id="profile-username"
                    type="text"
                    placeholder="Enter username"
                    value={this.state.txtUsername}
                    onChange={(e) => this.setState({ txtUsername: e.target.value })}
                  />
                </div>

                <div className="auth-group">
                  <label htmlFor="profile-password">Password</label>
                  <input
                    id="profile-password"
                    type="password"
                    placeholder="Enter password"
                    value={this.state.txtPassword}
                    onChange={(e) => this.setState({ txtPassword: e.target.value })}
                  />
                </div>

                <div className="auth-group">
                  <label htmlFor="profile-name">Full Name</label>
                  <input
                    id="profile-name"
                    type="text"
                    placeholder="Enter full name"
                    value={this.state.txtName}
                    onChange={(e) => this.setState({ txtName: e.target.value })}
                  />
                </div>

                <div className="auth-group">
                  <label htmlFor="profile-phone">Phone</label>
                  <input
                    id="profile-phone"
                    type="tel"
                    placeholder="Enter phone number"
                    value={this.state.txtPhone}
                    onChange={(e) => this.setState({ txtPhone: e.target.value })}
                  />
                </div>

                <div className="auth-group">
                  <label htmlFor="profile-email">Email</label>
                  <input
                    id="profile-email"
                    type="email"
                    placeholder="Enter email address"
                    value={this.state.txtEmail}
                    onChange={(e) => this.setState({ txtEmail: e.target.value })}
                  />
                </div>

                <button type="submit" className="auth-btn">
                  UPDATE
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>
    );
  }
}

export default Myprofile;