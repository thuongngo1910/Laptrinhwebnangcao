import axios from "axios";
import React, { Component } from "react";
import { Link } from "react-router-dom";
import withRouter from "../utils/withRouter";

class Menu extends Component {
  constructor(props) {
    super(props);
    this.state = {
      categories: [],
      txtKeyword: ""
    };
  }

  render() {
    const cates = this.state.categories.map((item) => {
      return (
        <Link
          key={item._id}
          to={"/product/category/" + item._id}
          className="nav-item"
        >
          {item.name}
        </Link>
      );
    });

    return (
      <div className="navbar-customer">
        <div className="nav-left">
          <Link to="/" className="nav-item">
            Home
          </Link>
          {cates}
        </div>

        <div className="nav-search">
          <form className="search-form">
            <input
              type="search"
              placeholder="Enter keyword"
              className="keyword"
              value={this.state.txtKeyword}
              onChange={(e) => {
                this.setState({ txtKeyword: e.target.value });
              }}
            />
            <input
              type="submit"
              value="SEARCH"
              onClick={(e) => this.btnSearchClick(e)}
            />
          </form>
        </div>
      </div>
    );
  }

  btnSearchClick(e) {
    e.preventDefault();
    const keyword = this.state.txtKeyword.trim();
    if (keyword) {
      this.props.navigate("/product/search/" + keyword);
    }
  }

  componentDidMount() {
    this.apiGetCategories();
  }

  // apis
  apiGetCategories() {
    axios.get("/api/customer/categories").then((res) => {
      const result = res.data;
      this.setState({ categories: result });
    });
  }
}

export default withRouter(Menu);