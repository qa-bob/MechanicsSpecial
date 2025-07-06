const Home = () => {
let name = "Mario";
    const handleClick = () => {
        console.log('hello');
        name = "Luigi";
    }
    return ( 
        <div className="home">
            <h2>Homepage</h2>
            <p> {name} </p>
            <button onClick={handleClick}>UpLoad</button>
        </div>

     );
}
 
export default Home;