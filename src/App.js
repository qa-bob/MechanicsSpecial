
import Navbar from './Navbar';
import Home from './Home';
//TODO: Need to check if JavaScript is running
//TODO: Need to check if cookies are still valid
//TODO: Add a Login with Google, Facebook, Windows, Instagram, Discord, 
// Craigslist
function App() {
  return (
    <div className="App">
      <Navbar />
      <div className="content">
        <Home />
      </div>
    </div>
  );
}

export default App;
