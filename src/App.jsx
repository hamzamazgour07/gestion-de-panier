import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import Ajouter from './ajoute'
import Panierlist from './panierlist'

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand bg-body-tertiary mb-4">
        <div className="container">
          <span className="navbar-brand">Panier</span>
          <div className="navbar-nav">
            <Link className="nav-link" to="/">Mon panier</Link>
            <Link className="nav-link" to="/ajouter">Ajouter article</Link>
          </div>
        </div>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/" element={<Panierlist />} />
          <Route path="/ajouter" element={<Ajouter />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
