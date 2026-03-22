import React, { Component } from "react";
import MyContext from "../contexts/MyContext";
import { NavLink } from "react-router-dom";

class Menu extends Component {
  static contextType = MyContext;

  lnkLogoutClick = () => {
    this.context.setToken("");
    this.context.setUsername("");
  };

  render() {
    return (
      <div className="admin-navbar">
        <div className="nav-left">
          <NavLink to="/admin/home" className="nav-item">
            Home
          </NavLink>
          <NavLink to="/admin/category" className="nav-item">
            Category
          </NavLink>
          <NavLink to="/admin/product" className="nav-item">
            Product
          </NavLink>
          <NavLink to="/admin/order" className="nav-item">
            Order
          </NavLink>
          <NavLink to="/admin/customer" className="nav-item">
            Customer
          </NavLink>
        </div>

        <div className="nav-right">
          <span className="welcome">
            Hello <b>{this.context.username}</b>
          </span>

          <span className="divider"></span>

          <span className="logout" onClick={this.lnkLogoutClick}>
            Logout
          </span>
        </div>
      </div>
    );
  }
}

export default Menu;