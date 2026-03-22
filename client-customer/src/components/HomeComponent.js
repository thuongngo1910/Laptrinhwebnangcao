import axios from 'axios';
import React, { Component } from 'react';
import { Link } from 'react-router-dom';

class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {
      newprods: [],
      hotprods: []
    };
  }

  getImageSrc(item) {
    return item.image?.startsWith('/images/')
      ? 'http://localhost:3000' + item.image
      : 'data:image/jpg;base64,' + item.image;
  }

  formatPrice(price) {
    if (price === null || price === undefined || price === '') return '';
    return Number(price).toLocaleString('vi-VN');
  }

  renderProductList(products) {
    return (
      <div className="shop-grid">
        {products.map((item) => (
          <div key={item._id} className="shop-card">
            <Link to={'/product/' + item._id} className="shop-card-link">
              <div className="shop-card-image-wrap">
                <img
                  src={this.getImageSrc(item)}
                  className="shop-card-image"
                  alt={item.name}
                />
              </div>

              <div className="shop-card-body">
                <h3 className="shop-card-name">{item.name}</h3>
                <p className="shop-card-price">
                  Price: {this.formatPrice(item.price)}
                </p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    );
  }

  render() {
    return (
      <div className="customer-page">
        <div className="section-block">
          <h2 className="section-title">NEW PRODUCTS</h2>
          {this.renderProductList(this.state.newprods)}
        </div>

        {this.state.hotprods.length > 0 ? (
          <div className="section-block">
            <h2 className="section-title">HOT PRODUCTS</h2>
            {this.renderProductList(this.state.hotprods)}
          </div>
        ) : (
          <div />
        )}
      </div>
    );
  }

  componentDidMount() {
    this.apiGetNewProducts();
    this.apiGetHotProducts();
  }

  apiGetNewProducts() {
    axios.get('/api/customer/products/new').then((res) => {
      const result = res.data;
      this.setState({ newprods: result || [] });
    });
  }

  apiGetHotProducts() {
    axios.get('/api/customer/products/hot').then((res) => {
      const result = res.data;
      this.setState({ hotprods: result || [] });
    });
  }
}

export default Home;