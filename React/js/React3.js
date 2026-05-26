// const heading = <h1 id="abc">This is a heading</h1>;

// ReactDOM.render(
//     heading,
//     document.getElementById('react-container')
// );

// const paragraph = <p>This is a test paragraph which is created by react. This paragraph has no attribute and is contained inside a div which is also created.</p>;


const box = (
    <div className="box">
        <h1 id="abc">This is a heading.</h1>
        <p>This is a test paragraph which is created by react. This paragraph has no attribute and is contained inside a div which is also created</p>
    </div>
)

ReactDOM.render(
    box,

    document.getElementById('react-container')
);