import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainPage from './components/Login/mainPage';
import TwoButtons from './components/Login/file.jsx';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<MainPage/>} />
        <Route path='/file' element={<TwoButtons/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;