import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import CryptoJS from 'crypto-js';

function App() {
  const [count, setCount] = useState(0)
  const [mensaje, setMensaje] = useState('')
  const [cifrado, setCifrado] = useState('')
  const [descifrado, setDescifrado] = useState('')

  const cifrar = (texto) => {
    var textoCifrado = CryptoJS.AES.encrypt(texto, '12345678').toString();
    return textoCifrado;
  }
  const descifrar = (texto) => {
    var bytes = CryptoJS.AES.decrypt(texto, '12345678');
    var textoDescifrado = bytes.toString(CryptoJS.enc.Utf8);
    return textoDescifrado;
  }
  return (
    <>
      <div className="App">
        <h2>Ingresa el mensaje para cifrar:</h2>
        <input 
          type="text" 
          value={mensaje} 
          onChange={(e) => setMensaje(e.target.value)} 
          placeholder="Mensaje" 
        />
        <button onClick={() => setCifrado(cifrar(mensaje))}>Cifrar</button>
        <br />
        <h2>Texto Cifrado: {cifrado}</h2>
        <button onClick={() => setDescifrado(descifrar(cifrado))}>Descifrar</button>
        <br />
        <h2>Texto Descifrado: {descifrado}</h2>
        <br />
      </div>
    </>
  )
}

export default App
