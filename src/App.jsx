import { BrowserRouter,Route,Routes,Link } from "react-router-dom";
import Ajouter from "./ajoute";
import Panierlist from "./panierlist";

function App(){
    return(
        <BrowserRouter>
            <nav className="navbar navbar-expand bg-primary mb-4">
                <div className="container">
                    <Link className="navbar-brand text-white fw-bold" to="/">Gestion Panier</Link>
                    <div className="navbar-nav">
                        <Link className="nav-link text-white" to="/">Accueil</Link>
                        <Link className="nav-link text-white" to="/ajouter">Ajouter article</Link>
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