import axios from 'axios';
import React, { Component } from 'react';
import MyContext from '../contexts/MyContext';
import withRouter from '../utils/withRouter';

class ProductDetail extends Component {
  static contextType = MyContext;

  constructor(props) {
    super(props);
    this.state = {
      product: null,
      txtQuantity: 1
    };
  }

  componentDidMount() {
    const params = this.props.params;
    this.apiGetProduct(params.id);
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

  btnAdd2CartClick = (e) => {
    e.preventDefault();
    const product = this.state.product;
    const quantity = parseInt(this.state.txtQuantity, 10);

    if (quantity && quantity > 0) {
      const mycart = [...this.context.mycart];
      const index = mycart.findIndex((x) => x.product._id === product._id);

      if (index === -1) {
        const newItem = { product: product, quantity: quantity };
        mycart.push(newItem);
      } else {
        mycart[index].quantity += quantity;
      }

      this.context.setMycart(mycart);
      alert('Added to cart successfully!');
    } else {
      alert('Please input quantity');
    }
  };

  apiGetProduct(id) {
    axios.get('/api/customer/products/' + id).then((res) => {
      const result = res.data;
      this.setState({ product: result });
    });
  }

  render() {
    const prod = this.state.product;

    if (prod != null) {
      return (
        <div className="customer-page">
          <section className="section-block">
            <h2 className="section-title">PRODUCT DETAILS</h2>

            <div className="product-detail-wrap">
              <div className="product-detail-card">
                <div className="product-detail-content">
                  <div className="product-detail-image">
                    <img
                      src={this.getImageSrc(prod.image)}
                      alt={prod.name}
                    />
                  </div>

                  <div className="product-detail-info">
                    <h2>{prod.name}</h2>
                    <p><strong>ID:</strong> {prod._id}</p>
                    <p><strong>Price: </strong>{this.formatPrice(prod.price)} vnđ</p>
                    <p><strong>Category:</strong> {prod.category.name}</p>

                    <div className="product-detail-actions">
                      <label htmlFor="quantity"><strong>Quantity:</strong></label>
                      <input
                        id="quantity"
                        type="number"
                        min="1"
                        max="99"
                        value={this.state.txtQuantity}
                        onChange={(e) => this.setState({ txtQuantity: e.target.value })}
                      />
                      <button onClick={this.btnAdd2CartClick}>ADD TO CART</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      );
    }

    return <div className="customer-page text-center">Loading...</div>;
  }
}

export default withRouter(ProductDetail);