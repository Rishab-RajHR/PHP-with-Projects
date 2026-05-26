
function Box(){
    return (
      <div className="box">
        <h1 >This is a heading.</h1>
        <p>This is a test paragraph which is created by react. This paragraph has no attribute and is contained inside a div which is also created</p>
      </div>
    );
}
    


ReactDOM.render(
    box,

    document.getElementById('react-container')
);