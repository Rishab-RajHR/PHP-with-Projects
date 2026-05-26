
class Box extends React.Component {
  state = { color: "black"};
    render(){
    return (
      <div className="box">
        <h1 id='abc'>{this.props.heading}</h1>
        <p>This is a test paragraph which is created by react. This paragraph has no attribute and is contained inside a div which is also created</p>
        <button>Red</button>
        <button>Yellow</button>
        <button>Blue</button>
        <button>Green</button>
      </div>
    );
  }
};

function App(){
    return (
       <div className="row">
          <div className="col">
              <Box heading='First Heading'/>
          </div>
          <div className="col">
              <Box heading='Second Heading'/>
          </div>
          <div className="col">
              <Box heading='Third Heading'/>
          </div>
          <div className="col">
              <Box heading='Fourth Heading'/>
          </div>
       </div>
    );
};
    


ReactDOM.render(
    <App />,

    document.getElementById('react-container')
);
ReactDOM.render(
    <Box />,

    document.getElementById('react-container')
);