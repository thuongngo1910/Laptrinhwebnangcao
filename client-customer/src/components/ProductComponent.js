import axios from 'axios';
import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import withRouter from '../utils/withRouter';

class Product extends Component {
  constructor(props) {
    super(props);
    this.state = {
      products: []
    };
    this.interval = null;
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

  componentDidMount() {
    this.loadProducts();
    this.startAutoReload();
  }

  componentDidUpdate(prevProps) {
    const oldCid = prevProps.params.cid;
    const newCid = this.props.params.cid;
    const oldKeyword = prevProps.params.keyword;
    const newKeyword = this.props.params.keyword;

    if (oldCid !== newCid || oldKeyword !== newKeyword) {
      this.loadProducts();
      this.stopAutoReload();
      this.startAutoReload();
    }
  }

  componentWillUnmount() {
    this.stopAutoReload();
  }

  startAutoReload() {
    this.interval = setInterval(() => {
      this.loadProducts();
    }, 3000);
  }

  stopAutoReload() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }

  loadProducts() {
    const params = this.props.params;

    if (params.cid) {
      this.apiGetProductsByCatID(params.cid);
    } else if (params.keyword) {
      this.apiGetProductsByKeyword(params.keyword);
    }
  }

  apiGetProductsByCatID(cid) {
    axios.get('/api/customer/products/category/' + cid).then((res) => {
      const result = res.data;
      this.setState({ products: result || [] });
    });
  }

  apiGetProductsByKeyword(keyword) {
    axios.get('/api/customer/products/search/' + keyword).then((res) => {
      const result = res.data;
      this.setState({ products: result || [] });
    });
  }

  render() {
    const prods = this.state.products.map((item) => {
      return (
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
      );
    });

    return (
      <div className="customer-page">
        <div className="section-block">
          <h2 className="section-title">LIST PRODUCTS</h2>
          <div className="shop-grid">{prods}</div>
        </div>
      </div>
    );
  }
}

export default withRouter(Product);