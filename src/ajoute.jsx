import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ajouArt } from "./actions";

export default function Ajouter(){

    const dispatch = useDispatch();
    const navigate=useNavigate();
    const {articles} = useSelector(state=>state);

    const [nom,setnom]=useState("")
    const [prix,setprix]=useState("")
    const [quantite,setquantite]=useState("")

    function articleAjouter(e){
       e.preventDefault();
        const nouveauId = articles.length > 0
    ? Math.max(...articles.map(a => a.id)) + 1
    : 1;

        const nouvelArticle ={
            id:nouveauId,
            nom:nom,
            prix:Number(prix),
            quantite:Number(quantite),
        }
        dispatch(ajouArt(nouvelArticle))
        navigate('/')
    }

    return(
        <>
        <h2 className="mb-3">Ajouter un article</h2>
        <form onSubmit={articleAjouter} className="card card-body">
            <div className="mb-3">
                <label className="form-label">Nom</label>
                <input type="text" className="form-control" value={nom} onChange={(e)=>setnom(e.target.value)} />
            </div>
            <div className="mb-3">
                <label className="form-label">Prix</label>
                <input type="number" className="form-control" value={prix} onChange={(e)=>setprix(e.target.value)} />
            </div>
            <div className="mb-3">
                <label className="form-label">Quantité</label>
                <input type="number" className="form-control" value={quantite} onChange={(e)=>setquantite(e.target.value)} />
            </div>
            <button type="submit" className="btn btn-primary">Ajouter au panier</button>
        </form>
        </>
    );
}
