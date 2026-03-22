import React, { Component } from "react";
import MyContext from "../contexts/MyContext";
import { NavLink } from "react-router-dom";

class Menu extends Component {
  static contextType = MyContext;

  render() {
    return (
      <div className="admin-navbar">
        <div className="nav-left">
          <NavLink to="/admin/home" className="nav-item">Home</NavLink>
          <NavLink to="/admin/category" className="nav-item">Category</NavLink>
          <NavLink to="/admin/product" className="nav-item">Product</NavLink>
          <NavLink to="/admin/order" className="nav-item">Order</NavLink>
          <NavLink to="/admin/customer" className="nav-item">Customer</NavLink>
        </div>

        <div className="nav-right">
          Hello <b>{this.context.username}</b> |{" "}
          <span className="nav-item logout" onClick={() => this.lnkLogoutClick()}>
            Logout
          </span>
        </div>
      </div>
    );
  }

  lnkLogoutClick() {
    this.context.setToken("");
    this.context.setUsername("");
  }
}

export default Menu;