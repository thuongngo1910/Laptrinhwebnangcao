import axios from "axios";
import React, { Component } from "react";
import MyContext from "../contexts/MyContext";
import { Navigate } from "react-router-dom";

class Customer extends Component {
  static contextType = MyContext;

  constructor(props) {
    super(props);
    this.state = {
      customers: []
    };
  }

  render() {
    if (this.context.token === "")
      return <Navigate replace to="/login" />;

    const cus = this.state.customers.map((item) => {
      return (
        <tr key={item._id}>
          <td>{item._id}</td>
          <td>{item.username}</td>
          <td>{item.password}</td>
          <td>{item.name}</td>
          <td>{item.phone}</td>
          <td>{item.email}</td>
        </tr>
      );
    });

    return (
      <div className="admin-panel">
        <h2 className="text-center">CUSTOMER LIST</h2>
        <table className="datatable">
          <tbody>
            <tr>
              <th>ID</th>
              <th>Username</th>
              <th>Password</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
            </tr>
            {cus}
          </tbody>
        </table>
      </div>
    );
  }

  componentDidMount() {
    this.apiGetCustomers();
  }

  apiGetCustomers() {
    const config = { headers: { "x-access-token": this.context.token } };
    axios.get("/api/admin/customer", config).then((res) => {
      this.setState({ customers: res.data });
    });
  }
}

export default Customer;