import axios from "axios";
import React, { Component } from "react";
import MyContext from "../contexts/MyContext";
import { Navigate } from "react-router-dom";

class Order extends Component {
  static contextType = MyContext;

  constructor(props) {
    super(props);
    this.state = {
      orders: []
    };
  }

  componentDidMount() {
    this.apiGetOrders();
  }

  formatPrice(price) {
    if (price === null || price === undefined || price === "") return "";
    return Number(price).toLocaleString("vi-VN");
  }

  apiGetOrders() {
    const config = { headers: { "x-access-token": this.context.token } };
    axios.get("/api/admin/order", config).then((res) => {
      this.setState({ orders: res.data || [] });
    });
  }

  render() {
    if (this.context.token === "") {
      return <Navigate replace to="/login" />;
    }

    const orders = this.state.orders.map((item) => {
      return (
        <tr key={item._id}>
          <td>{item._id}</td>
          <td>{new Date(item.cdate).toLocaleString()}</td>
          <td>{item.customer?.name}</td>
          <td>{item.customer?.phone}</td>
          <td>{this.formatPrice(item.total)} vnđ</td>
          <td>{item.status}</td>
        </tr>
      );
    });

    return (
      <div className="admin-panel">
        <h2 className="text-center">ORDER LIST</h2>

        <table className="datatable">
          <thead>
            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Customer</th>
              <th>Phone</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>{orders}</tbody>
        </table>
      </div>
    );
  }
}

export default Order;