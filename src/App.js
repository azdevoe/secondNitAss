import './App.css';
import Comp from './comp';
function App() {
  return (
    <div className="App">
        <div className="mainC">
          <img src="https://th.bing.com/th/id/OIP.xAohzJ4-VCCTQKC1OMtrQwHaEo?w=281&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" alt="" />
          <h2 style={{color:'white'}}>I am vengance</h2>
          <p className="london">London, United kingdom</p>
          <p style={{color:'white'}}>"Frontend Developer And Avid Reader"</p>
          <Comp socials={'Github'}/>
          <Comp socials={'Frontend Master'}/>
          <Comp socials={'Linkdin'}/>
          <Comp socials={'Twitter'}/>
          <Comp socials={'Instagram'}/>


        </div>
    </div>
  );
}

export default App;
