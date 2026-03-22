import axios from 'axios';
import React, { Component } from 'react';
import MyContext from '../contexts/MyContext';

class CategoryDetail extends Component {
  static contextType = MyContext;

  constructor(props) {
    super(props);
    this.state = {
      txtID: '',
      txtName: ''
    };
  }

  componentDidUpdate(prevProps) {
    if (this.props.item !== prevProps.item) {
      this.setState({
        txtID: this.props.item?._id || '',
        txtName: this.props.item?.name || ''
      });
    }
  }

  resetForm = () => {
    this.setState({
      txtID: '',
      txtName: ''
    });
  };

  apiGetCategories() {
    const config = { headers: { 'x-access-token': this.context.token } };
    axios.get('/api/admin/categories', config).then((res) => {
      const result = res.data || [];
      this.props.updateCategories(result);
    });
  }

  btnAddClick = (e) => {
    e.preventDefault();
    const name = this.state.txtName.trim();

    if (name) {
      const cate = { name };
      this.apiPostCategory(cate);
    } else {
      alert('Please input name');
    }
  };

  btnUpdateClick = (e) => {
    e.preventDefault();
    const id = this.state.txtID;
    const name = this.state.txtName.trim();

    if (id && name) {
      const cate = { name };
      this.apiPutCategory(id, cate);
    } else {
      alert('Please input id and name');
    }
  };

  btnDeleteClick = (e) => {
    e.preventDefault();

    if (window.confirm('ARE YOU SURE?')) {
      const id = this.state.txtID;
      if (id) {
        this.apiDeleteCategory(id);
      } else {
        alert('Please input id');
      }
    }
  };

  apiPostCategory(cate) {
    const config = { headers: { 'x-access-token': this.context.token } };
    axios.post('/api/admin/categories', cate, config).then((res) => {
      const result = res.data;
      if (result) {
        alert('SUCCESS!');
        this.resetForm();
        this.apiGetCategories();
      } else {
        alert('FAIL!');
      }
    });
  }

  apiPutCategory(id, cate) {
    const config = { headers: { 'x-access-token': this.context.token } };
    axios.put('/api/admin/categories/' + id, cate, config).then((res) => {
      const result = res.data;
      if (result) {
        alert('SUCCESS!');
        this.apiGetCategories();
      } else {
        alert('FAIL!');
      }
    });
  }

  apiDeleteCategory(id) {
    const config = { headers: { 'x-access-token': this.context.token } };
    axios.delete('/api/admin/categories/' + id, config).then((res) => {
      const result = res.data;
      if (result) {
        alert('SUCCESS!');
        this.resetForm();
        this.apiGetCategories();
      } else {
        alert('FAIL!');
      }
    });
  }

  render() {
    return (
      <div className="category-detail-box">
        <h2 className="text-center">CATEGORY DETAIL</h2>

        <form className="category-form">
          <div className="category-group">
            <label>ID</label>
            <input
              type="text"
              value={this.state.txtID}
              readOnly
            />
          </div>

          <div className="category-group">
            <label>Name</label>
            <input
              type="text"
              value={this.state.txtName}
              onChange={(e) => this.setState({ txtName: e.target.value })}
              placeholder="Nhập tên danh mục"
            />
          </div>

          <div className="admin-actions">
            <button
              type="button"
              className="admin-btn"
              onClick={this.btnAddClick}
            >
              ADD NEW
            </button>

            <button
              type="button"
              className="admin-btn"
              onClick={this.btnUpdateClick}
            >
              UPDATE
            </button>

            <button
              type="button"
              className="admin-btn delete"
              onClick={this.btnDeleteClick}
            >
              DELETE
            </button>
          </div>
        </form>
      </div>
    );
  }
}

export default CategoryDetail;