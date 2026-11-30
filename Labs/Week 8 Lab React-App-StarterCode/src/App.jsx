import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './components/Home'
import Registration from './components/Registration'
import Login from './components/Login'
import Help from './components/Help'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout route: shared header, menu and sidebar */}
        <Route path="/" element={<Layout />}>
          {/* Child routes: only the main area changes */}
          <Route index element={<Home />} />
          <Route path="register" element={<Registration />} />
          <Route path="login" element={<Login />} />
          <Route path="help" element={<Help />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App