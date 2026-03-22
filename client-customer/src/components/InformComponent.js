import React, { Component } from "react";
import { Link } from "react-router-dom";
import MyContext from "../contexts/MyContext";

class Inform extends Component {
  static contextType = MyContext;

  render() {
    return (
      <div className="topbar">
        <div className="topbar-left">
          {this.context.token === "" ? (
            <>
              <Link to="/login" className="btn-outline">
                Login
              </Link>

              <Link to="/signup" className="btn-primary">
                Sign-up
              </Link>
            </>
          ) : (
            <>
              <span className="welcome-text">
                Hello <b>{this.context.customer.name}</b>
              </span>

              <Link to="/myprofile" className="btn-outline">
                My profile
              </Link>

              <Link to="/myorders" className="btn-outline">
                My orders
              </Link>

              <span
                className="btn-logout"
                onClick={() => this.lnkLogoutClick()}
              >
                Logout
              </span>
            </>
          )}
        </div>

        <div className="topbar-right">
          <Link to="/mycart" className="cart-btn">
            🛒 My cart
            <span className="cart-badge">{this.context.mycart.length}</span>
          </Link>
        </div>
      </div>
    );
  }

  lnkLogoutClick() {
    this.context.setToken("");
    this.context.setCustomer(null);
    this.context.setMycart([]);
  }
}

export default Inform;