import { Component } from 'react';

class Home extends Component {
  render() {
    return (
      <div className="align-center">
        <h2 className="text-center">ADMIN DASHBOARD</h2>
        <p style={{ textAlign: "center", marginTop: "10px", color: "#6b7280" }}>
          Welcome to admin panel. Manage your system here.
        </p>
      </div>
    );
  }
}

export default Home;