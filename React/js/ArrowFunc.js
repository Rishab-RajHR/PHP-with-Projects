const Box = () => {
    return (
        <div className="box">
            <h1 id="abc">This is a heading.</h1>
            <p>This is a test paragraph which is created by React </p>
        </div>
    );
};

// Arrow function for app component
const App = () => {
    return (
      <div className="row">
          <div className="col">
              <Box />
          </div>
          <div className="col">
              <Box />
          </div>
      </div>
    );
};

ReactDOM.render(
    <Box />,

    document.getElementById('react-container')
);