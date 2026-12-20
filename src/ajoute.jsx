import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ajouArt } from "./actions";

export default function Ajouter(){
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {articles} = useSelector(state=>state);
    const [nom,setnom] = useState("");
    const [prix,setprix] = useState("");
    const [quantite,setquantite] = useState("");

    function articleAjouter(e){
        e.preventDefault();
        const nouveauId = articles.length>0 ? Math.max(...articles.map(a=>a.id))+1 : 1;
        const nouvelArticle = {id:nouveauId,nom,prix:Number(prix),quantite:Number(quantite)};
        dispatch(ajouArt(nouvelArticle));
        navigate("/");
    }

    return(
        <div className="card shadow-sm mx-auto" style={{maxWidth:"650px"}}>
            <div className="card-header bg-primary text-white">
                <h4 className="mb-0">Ajouter un article</h4>
            </div>
            <form onSubmit={articleAjouter} className="card-body">
                <div className="mb-3">
                    <label className="form-label fw-bold">Nom</label>
                    <input type="text" className="form-control" placeholder="Nom de l'article..." value={nom} onChange={e=>setnom(e.target.value)} required />
                </div>
                <div className="mb-3">
                    <label className="form-label fw-bold">Prix (DH)</label>
                    <input type="number" className="form-control" min="0" step="0.01" placeholder="Prix..." value={prix} onChange={e=>setprix(e.target.value)} required />
                </div>
                <div className="mb-3">
                    <label className="form-label fw-bold">Quantité</label>
                    <input type="number" className="form-control" min="1" placeholder="Quantité..." value={quantite} onChange={e=>setquantite(e.target.value)} required />
                </div>
                <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary">Ajouter au panier</button>
                    <button type="button" className="btn btn-secondary" onClick={()=>navigate("/")}>Annuler</button>
                </div>
            </form>
        </div>
    );
}