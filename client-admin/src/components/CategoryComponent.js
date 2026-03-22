import axios from 'axios';
import React, { Component } from 'react';
import MyContext from '../contexts/MyContext';
import CategoryDetail from './CategoryDetailComponent';

class Category extends Component {
  static contextType = MyContext;

  constructor(props) {
    super(props);
    this.state = {
      categories: [],
      itemSelected: null
    };
  }

  componentDidMount() {
    this.apiGetCategories();
  }

  trItemClick = (item) => {
    this.setState({ itemSelected: item });
  };

  apiGetCategories() {
    const config = { headers: { 'x-access-token': this.context.token } };
    axios.get('/api/admin/categories', config).then((res) => {
      const result = res.data || [];
      this.setState({ categories: result });
    });
  }

  updateCategories = (categories) => {
    const currentSelectedId = this.state.itemSelected?._id || null;
    const updatedSelectedItem =
      categories.find((item) => item._id === currentSelectedId) || null;

    this.setState({
      categories,
      itemSelected: updatedSelectedItem
    });
  };

  render() {
    const { categories, itemSelected } = this.state;

    const cates = categories.map((item) => {
      const isActive = itemSelected && itemSelected._id === item._id;

      return (
        <tr
          key={item._id}
          className={isActive ? 'row-active' : ''}
          onClick={() => this.trItemClick(item)}
        >
          <td>{item._id}</td>
          <td>{item.name}</td>
        </tr>
      );
    });

    return (
      <div className="admin-grid category-grid">
        <div className="admin-panel">
          <h2 className="text-center">CATEGORY LIST</h2>

          <table className="datatable">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
              </tr>
            </thead>
            <tbody>{cates}</tbody>
          </table>
        </div>

        <div className="admin-panel">
          <CategoryDetail
            item={itemSelected}
            updateCategories={this.updateCategories}
          />
        </div>
      </div>
    );
  }
}

export default Category;