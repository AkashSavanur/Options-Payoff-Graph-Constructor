import './App.css';
import ExpirationGraph from './Components/ExpirationGraph';
import Black from './Components/Black';
import Home from './Components/Home';
import { BrowserRouter as Router, Route, Routes, useNavigate } from "react-router-dom";
import { RecoilRoot, useSetRecoilState, useRecoilValue, useRecoilState } from "recoil"; 


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/expiration-graph-constructor" element={<ExpirationGraph/>}></Route>
        <Route path="/black-scholes-valuation" element={<Black/>}></Route>
      </Routes>
    </Router>
    
  );
}

const Root = () => (
  <RecoilRoot>
    <App />
  </RecoilRoot>
);

export default App;
