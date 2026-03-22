import axios from "axios";
import React, { Component } from "react";
import MyContext from "../contexts/MyContext";

class ProductDetail extends Component {
  static contextType = MyContext;

  constructor(props) {
    super(props);
    this.state = {
      categories: [],
      txtID: "",
      txtName: "",
      txtPrice: "",
      cmbCategory: "",
      imgProduct: "",
    };
  }

  componentDidMount() {
    this.apiGetCategories();
  }

  componentDidUpdate(prevProps) {
    if (this.props.item && this.props.item !== prevProps.item) {
      this.setState({
        txtID: this.props.item._id || "",
        txtName: this.props.item.name || "",
        txtPrice: this.formatPrice(this.props.item.price),
        cmbCategory: this.props.item.category?._id || "",
        imgProduct: this.props.item.image || "",
      });
    }
  }

  getImageSrc(image) {
    if (!image) return "";
    if (image.startsWith("/images/")) return "http://localhost:3000" + image;
    if (image.startsWith("data:image/")) return image;
    return "data:image/jpg;base64," + image;
  }

  formatPrice(value) {
    if (value === null || value === undefined || value === "") return "";
    const numericValue = value.toString().replace(/\D/g, "");
    if (!numericValue) return "";
    return Number(numericValue).toLocaleString("vi-VN");
  }

  parsePrice(value) {
    if (!value) return 0;
    return parseInt(value.toString().replace(/\D/g, ""), 10) || 0;
  }

  handlePriceChange = (e) => {
    const rawValue = e.target.value.replace(/\D/g, "");
    const formattedValue = rawValue
      ? Number(rawValue).toLocaleString("vi-VN")
      : "";
    this.setState({ txtPrice: formattedValue });
  };

  previewImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        this.setState({ imgProduct: evt.target.result });
      };
      reader.readAsDataURL(file);
    }
  };

  btnAddClick = (e) => {
    e.preventDefault();

    const name = this.state.txtName.trim();
    const price = this.parsePrice(this.state.txtPrice);
    const category = this.state.cmbCategory;
    const image = this.state.imgProduct.replace(
      /^data:image\/[a-z]+;base64,/,
      ""
    );

    if (name && price > 0 && category && image) {
      const prod = {
        name,
        price,
        category,
        image,
      };
      this.apiPostProduct(prod);
    } else {
      alert("Please input name, price, category and image");
    }
  };

  btnUpdateClick = (e) => {
    e.preventDefault();

    const id = this.state.txtID;
    const name = this.state.txtName.trim();
    const price = this.parsePrice(this.state.txtPrice);
    const category = this.state.cmbCategory;
    const image = this.state.imgProduct.replace(
      /^data:image\/[a-z]+;base64,/,
      ""
    );

    if (id && name && price > 0 && category && image) {
      const prod = {
        name,
        price,
        category,
        image,
      };
      this.apiPutProduct(id, prod);
    } else {
      alert("Please input id, name, price, category and image");
    }
  };

  btnDeleteClick = (e) => {
    e.preventDefault();

    if (window.confirm("ARE YOU SURE?")) {
      const id = this.state.txtID;
      if (id) {
        this.apiDeleteProduct(id);
      } else {
        alert("Please input id");
      }
    }
  };

  resetForm() {
    this.setState({
      txtID: "",
      txtName: "",
      txtPrice: "",
      cmbCategory:
        this.state.categories.length > 0 ? this.state.categories[0]._id : "",
      imgProduct: "",
    });
  }

  apiGetCategories() {
    const config = { headers: { "x-access-token": this.context.token } };
    axios.get("/api/admin/categories", config).then((res) => {
      const result = res.data;
      this.setState({
        categories: result,
        cmbCategory: result.length > 0 ? result[0]._id : "",
      });
    });
  }

  apiPostProduct(prod) {
    const config = { headers: { "x-access-token": this.context.token } };
    axios.post("/api/admin/products", prod, config).then((res) => {
      const result = res.data;
      if (result) {
        alert("SUCCESS!");
        this.resetForm();
        this.apiGetProducts();
      } else {
        alert("FAIL!");
      }
    });
  }

  apiPutProduct(id, prod) {
    const config = { headers: { "x-access-token": this.context.token } };
    axios.put("/api/admin/products/" + id, prod, config).then((res) => {
      const result = res.data;
      if (result) {
        alert("UPDATED SUCCESSFULLY!");
        this.apiGetProducts();
      } else {
        alert("UPDATE FAILED!");
      }
    });
  }

  apiDeleteProduct(id) {
    const config = { headers: { "x-access-token": this.context.token } };
    axios.delete("/api/admin/products/" + id, config).then((res) => {
      const result = res.data;
      if (result) {
        alert("DELETED SUCCESSFULLY!");
        this.resetForm();
        this.apiGetProducts();
      } else {
        alert("DELETE FAILED!");
      }
    });
  }

  apiGetProducts() {
    const config = { headers: { "x-access-token": this.context.token } };
    axios
      .get("/api/admin/products?page=" + this.props.curPage, config)
      .then((res) => {
        const result = res.data;

        if (result.products.length !== 0) {
          this.props.updateProducts(
            result.products,
            result.noPages,
            result.curPage
          );
        } else {
          axios
            .get("/api/admin/products?page=" + (this.props.curPage - 1), config)
            .then((res) => {
              const result = res.data;
              this.props.updateProducts(
                result.products,
                result.noPages,
                result.curPage
              );
            });
        }
      });
  }

  render() {
    const cates = this.state.categories.map((cate) => {
      return (
        <option key={cate._id} value={cate._id}>
          {cate.name}
        </option>
      );
    });

    return (
      <div>
        <h2 className="text-center">PRODUCT DETAIL</h2>

        <form>
          <table>
            <tbody>
              <tr>
                <td>ID</td>
                <td>
                  <input
                    type="text"
                    value={this.state.txtID}
                    onChange={(e) => {
                      this.setState({ txtID: e.target.value });
                    }}
                    readOnly
                  />
                </td>
              </tr>

              <tr>
                <td>Name</td>
                <td>
                  <input
                    type="text"
                    value={this.state.txtName}
                    onChange={(e) => {
                      this.setState({ txtName: e.target.value });
                    }}
                  />
                </td>
              </tr>

              <tr>
                <td>Price</td>
                <td>
                  <input
                    type="text"
                    value={this.state.txtPrice}
                    onChange={this.handlePriceChange}
                    placeholder="Nhập giá"
                  />
                </td>
              </tr>

              <tr>
                <td>Image</td>
                <td>
                  <input
                    type="file"
                    name="fileImage"
                    accept="image/jpeg, image/png, image/gif"
                    onChange={this.previewImage}
                  />
                </td>
              </tr>

              <tr>
                <td>Category</td>
                <td>
                  <select
                    value={this.state.cmbCategory}
                    onChange={(e) => {
                      this.setState({ cmbCategory: e.target.value });
                    }}
                  >
                    {cates}
                  </select>
                </td>
              </tr>

              <tr>
                <td></td>
                <td>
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
                </td>
              </tr>

              <tr>
                <td colSpan="2">
                  {this.state.imgProduct ? (
                    <img
                      src={this.getImageSrc(this.state.imgProduct)}
                      width="300"
                      height="300"
                      alt="product"
                    />
                  ) : null}
                </td>
              </tr>
            </tbody>
          </table>
        </form>
      </div>
    );
  }
}

export default ProductDetail;