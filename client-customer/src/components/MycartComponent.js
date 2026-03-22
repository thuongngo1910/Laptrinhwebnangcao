import axios from 'axios';
import React, { Component } from 'react';
import MyContext from '../contexts/MyContext';
import CartUtil from '../utils/CartUtil';
import withRouter from '../utils/withRouter';

class Mycart extends Component {
  static contextType = MyContext;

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

  lnkRemoveClick = (id) => {
    const mycart = [...this.context.mycart];
    const index = mycart.findIndex((x) => x.product._id === id);

    if (index !== -1) {
      mycart.splice(index, 1);
      this.context.setMycart(mycart);
    }
  };

  lnkCheckoutClick = () => {
    if (window.confirm('ARE YOU SURE?')) {
      if (this.context.mycart.length > 0) {
        const total = CartUtil.getTotal(this.context.mycart);
        const items = this.context.mycart;
        const customer = this.context.customer;

        if (customer) {
          this.apiCheckout(total, items, customer);
        } else {
          this.props.navigate('/login');
        }
      } else {
        alert('Your cart is empty');
      }
    }
  };

  apiCheckout(total, items, customer) {
    const body = { total: total, items: items, customer: customer };
    const config = { headers: { 'x-access-token': this.context.token } };

    axios.post('/api/customer/checkout', body, config).then((res) => {
      const result = res.data;
      if (result) {
        alert('Checkout successful!');
        this.context.setMycart([]);
        this.props.navigate('/home');
      } else {
        alert('Checkout failed!');
      }
    });
  }

  render() {
    const mycart = this.context.mycart;
    const total = CartUtil.getTotal(mycart);

    return (
      <div className="customer-page">
        <section className="section-block">
          <h2 className="section-title">ITEM LIST</h2>

          {mycart.length === 0 ? (
            <div className="cart-empty">
              <p>Your cart is empty.</p>
            </div>
          ) : (
            <div className="cart-wrap">
              <div className="cart-card">
                <div className="cart-table-wrap">
                  <table className="cart-table">
                    <thead>
                      <tr>
                        <th>No.</th>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Amount</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mycart.map((item, index) => (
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
                          <td>
                            {this.formatPrice(item.product.price * item.quantity)}
                          </td>
                          <td>
                            <button
                              className="cart-remove-btn"
                              onClick={() => this.lnkRemoveClick(item.product._id)}
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="cart-summary">
                  <h3>Total: {this.formatPrice(total)} vnđ</h3>
                  <button
                    className="cart-checkout-btn"
                    onClick={this.lnkCheckoutClick}
                  >
                    ORDER NOW
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    );
  }
}

export default withRouter(Mycart);