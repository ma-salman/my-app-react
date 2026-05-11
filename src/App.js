//import logo from './logo.svg';
import './App.css';
import About from './components/About';
import Navbar from './components/Navbar';//we need to import every js file here , like we imported Navbar
import TextForm from './components/TextForm';

function App() {
  return (
    //fragemnt tag <> </> - by using this we can we can write mutliple tags spereratly.
    <>
      <Navbar title="TextUtils" About="AboutText" />
      <div className="container">
        <TextForm  heading ="Enter the text to Analyse"/>
      </div>
      <About/>

    </>


  );
}




export default App;
