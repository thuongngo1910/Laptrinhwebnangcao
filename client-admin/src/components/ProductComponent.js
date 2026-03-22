import axios from 'axios';
import React, { Component } from 'react';
import MyContext from '../contexts/MyContext';
import ProductDetail from './ProductDetailComponent';

class Product extends Component {
  static contextType = MyContext;

  constructor(props) {
    super(props);
    this.state = {
      products: [],
      noPages: 0,
      curPage: 1,
      itemSelected: null
    };
  }

  componentDidMount() {
    this.apiGetProducts(this.state.curPage);
  }

  getImageSrc(image) {
    if (!image) return '';
    if (image.startsWith('/images/')) return 'http://localhost:3000' + image;
    return 'data:image/jpg;base64,' + image;
  }

  formatPrice(price) {
    if (price === null || price === undefined || price === '') return '';
    return Number(price).toLocaleString('vi-VN');
  }

  updateProducts = (products, noPages, curPage) => {
    const currentSelectedId = this.state.itemSelected?._id || null;
    const updatedSelectedItem =
      products.find((item) => item._id === currentSelectedId) || null;

    this.setState({
      products,
      noPages,
      curPage,
      itemSelected: updatedSelectedItem
    });
  };

  lnkPageClick = (page) => {
    this.apiGetProducts(page);
  };

  trItemClick = (item) => {
    this.setState({ itemSelected: item });
  };

  apiGetProducts(page) {
    const config = { headers: { 'x-access-token': this.context.token } };

    axios.get('/api/admin/products?page=' + page, config).then((res) => {
      const result = res.data;
      const products = result.products || [];
      const noPages = result.noPages || 0;
      const curPage = result.curPage || 1;

      const currentSelectedId = this.state.itemSelected?._id || null;
      const updatedSelectedItem =
        products.find((item) => item._id === currentSelectedId) || null;

      this.setState({
        products,
        noPages,
        curPage,
        itemSelected: updatedSelectedItem
      });
    });
  }

  render() {
    const { products, noPages, curPage, itemSelected } = this.state;

    const prods = products.map((item) => {
      const isActive = itemSelected && itemSelected._id === item._id;

      return (
        <tr
          key={item._id}
          className={isActive ? 'row-active' : ''}
          onClick={() => this.trItemClick(item)}
        >
          <td>{item._id}</td>
          <td>{item.name}</td>
          <td>{this.formatPrice(item.price)}</td>
          <td>{item.cdate ? new Date(item.cdate).toLocaleString() : ''}</td>
          <td>{item.category ? item.category.name : ''}</td>
          <td>
            <img
              src={this.getImageSrc(item.image)}
              width="100"
              height="100"
              alt={item.name}
            />
          </td>
        </tr>
      );
    });

    const pagination = Array.from({ length: noPages }, (_, index) => {
      const page = index + 1;

      return page === curPage ? (
        <span key={index} className="page-item active">
          {page}
        </span>
      ) : (
        <span
          key={index}
          className="page-item"
          onClick={() => this.lnkPageClick(page)}
        >
          {page}
        </span>
      );
    });

    return (
      <div className="admin-grid">
        <div className="admin-panel">
          <h2 className="text-center">PRODUCT LIST</h2>

          <table className="datatable">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Price</th>
                <th>Creation date</th>
                <th>Category</th>
                <th>Image</th>
              </tr>
            </thead>
            <tbody>{prods}</tbody>
          </table>

          <div className="pagination-wrap">{pagination}</div>
        </div>

        <div className="admin-panel">
          <ProductDetail
            item={itemSelected}
            curPage={curPage}
            updateProducts={this.updateProducts}
          />
        </div>
      </div>
    );
  }
}

export default Product;