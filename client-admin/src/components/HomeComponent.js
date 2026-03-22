import { Component } from 'react';
import { Link } from 'react-router-dom';

class Home extends Component {
  render() {
    return (
      <div className="admin-home-simple">
        
        <div className="admin-home-hero">
          <p className="admin-home-brand">AppleStore</p>
          <h1 className="admin-home-title">ADMIN DASHBOARD</h1>
          <p className="admin-home-desc">
            Welcome to admin panel. Manage your system here.
          </p>
        </div>

        <div className="admin-home-cards">

          <Link to="/admin/category" className="admin-home-card-item">
            <h3>Category</h3>
            <p>Quản lý danh mục sản phẩm</p>
          </Link>

          <Link to="/admin/product" className="admin-home-card-item">
            <h3>Product</h3>
            <p>Quản lý thông tin sản phẩm và giá bán</p>
          </Link>

          <Link to="/admin/order" className="admin-home-card-item">
            <h3>Order</h3>
            <p>Theo dõi đơn hàng của khách</p>
          </Link>

          <Link to="/admin/customer" className="admin-home-card-item">
            <h3>Customer</h3>
            <p>Quản lý dữ liệu khách hàng</p>
          </Link>

        </div>
      </div>
    );
  }
}

export default Home;