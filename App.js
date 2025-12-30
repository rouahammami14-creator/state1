import logo from './logo.svg';
import './App.css';
import React from "react";

class App extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      Person: {
        fullName: "Roua Hammami",
        bio: "Future full-stack developer ✨",
        imgSrc: "https://via.placeholder.com/150",
        profession: "Web Developer",
      },
      shows: false,
      timeInterval: 0,
    };
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState({ timeInterval: this.state.timeInterval + 1 });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { Person, shows, timeInterval } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <button onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div style={{ marginTop: "20px" }}>
            <img src={Person.imgSrc} alt="profile" />
            <h2>{Person.fullName}</h2>
            <p>{Person.bio}</p>
            <p><strong>{Person.profession}</strong></p>
          </div>
        )}

        <p>Component mounted since: {timeInterval} seconds</p>
      </div>
    );
  }
}

export default App;

