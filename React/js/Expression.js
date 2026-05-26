// const name = "Alex";
const myAttr = 'abc';

const box = (
    <div className="box">
        {/* <h1 id="abc">This is {name}'s heading {8+4}.</h1> */}
        <h1 id={myAttr}>This is {8+5} heading.</h1>
        <p>This is a test paragraph which is created by react. This paragraph has no attribute and is contained inside a div which is also created</p>
    </div>
);

ReactDOM.render(
    box,

    document.getElementById('react-container')
);