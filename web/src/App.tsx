
import { makeServer } from './mocks/server';
import Home from './pages/Home'

function App() {
  makeServer();
  return (
    <>
      <Home/>
    </>
  )
}

export default App
