import React, { Component } from 'react';
import axios from 'axios';
import MyContext from '../contexts/MyContext';
import { Navigate } from 'react-router-dom';

class Myorders extends Component {
  static contextType = MyContext;

  constructor(props) {
    super(props);
    this.state = {
      orders: [],
      order: null
    };
  }

  componentDidMount() {
    const customer = this.context.customer;
    if (customer) {
      this.apiGetOrdersByCustID(customer._id);
    }
  }

  getImageSrc(image) {
    if (!image) return '';

    if (image.startsWith('/images/')) {
      return 'http://localhost:3000' + image;
    }

    if (image.startsWith('data:image/')) {
      return image;
    }

    return 'data:image/jpg;base64,' + image;
  }

  formatPrice(price) {
    if (price === null || price === undefined || price === '') return '';
    return Number(price).toLocaleString('vi-VN');
  }

  trItemClick = (item) => {
    this.setState({ order: item });
  };

  apiGetOrdersByCustID(cid) {
    const config = { headers: { 'x-access-token': this.context.token } };
    axios.get('/api/customer/orders/customer/' + cid, config).then((res) => {
      const result = res.data || [];
      this.setState({
        orders: result,
        order: result.length > 0 ? result[0] : null
      });
    });
  }

  render() {
    if (this.context.token === '') {
      return <Navigate replace to="/login" />;
    }

    const { orders, order } = this.state;

    return (
      <div className="customer-page">
        <section className="section-block">
          <h2 className="section-title">MY ORDERS</h2>

          {orders.length === 0 ? (
            <div className="cart-empty">
              <p>You have no orders yet.</p>
            </div>
          ) : (
            <>
              <div className="orders-wrap">
                <div className="orders-card">
                  <div className="cart-table-wrap">
                    <table className="orders-table">
                      <thead>
                        <tr>
                          <th>No.</th>
                          <th>Order ID</th>
                          <th>Date</th>
                          <th>Total</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((item, index) => (
                          <tr
                            key={item._id}
                            className={
                              order && order._id === item._id
                                ? 'order-row-active'
                                : ''
                            }
                            onClick={() => this.trItemClick(item)}
                          >
                            <td>{index + 1}</td>
                            <td>{item._id}</td>
                            <td>{new Date(item.cdate).toLocaleString()}</td>
                            <td>{this.formatPrice(item.total)} vnđ</td>
                            <td>{item.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {order ? (
                <div className="orders-wrap">
                  <div className="orders-card">
                    <h3 className="order-detail-title">ORDER DETAIL</h3>

                    <div className="cart-table-wrap">
                      <table className="orders-table">
                        <thead>
                          <tr>
                            <th>No.</th>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Quantity</th>
                          </tr>
                        </thead>
                        <tbody>
                          {order.items.map((item, index) => (
                            <tr key={item.product._id}>
                              <td>{index + 1}</td>
                              <td>
                                <img
                                  className="cart-product-image"
                                  src={this.getImageSrc(item.product.image)}
                                  alt={item.product.name}
                                />
                              </td>
                              <td>{item.product.name}</td>
                              <td>{item.product.category.name}</td>
                              <td>{this.formatPrice(item.product.price)} vnđ</td>
                              <td>{item.quantity}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : null}
            </>
          )}
        </section>
      </div>
    );
  }
}

export default Myorders;