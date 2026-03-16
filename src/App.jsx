import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Balance from "./components/Balance.jsx";
import Operation from "./components/Operation.jsx";

function App() {
    const [balance, setBalance] = useState(0);

    const deposit = amount => setBalance(prevState => prevState + amount);
    const withdraw = amount => setBalance(prevState => prevState - amount >= 0 ? prevState - amount : prevState);

  return (
    <div>
      <Balance balance={balance}/>
      <Operation deposit={deposit} withdraw={withdraw}/>
    </div>
  )
}

export default App
