import { Component } from "react";

class ClassComponent extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  render() {
    return (
      <div style={{ border: "2px solid green", padding: "10px", margin: "10px" }}>
        <h2>Class Component</h2>
        <p>Лічильник: {this.state.count}</p>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Додати
        </button>
      </div>
    );
  }
}

export default ClassComponent;