import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { supprimerArt,modifierArt,appliqueRemise } from "./actions";

export default function Panierlist(){
    const {articles,remise} = useSelector(state=>state);
    const dispatch = useDispatch();
    const [code,setcode] = useState("");
    const total = articles.reduce((s,a)=>s+(a.prix*a.quantite),0);
    const totalApres = total-(total*remise/100);

    function remiseAppliquer(e){
        e.preventDefault();
        if(code.toUpperCase()!=="PROMO10" && code.toUpperCase()!=="PROMO20"){
            alert("Code de réduction invalide !");
            return;
        }
        dispatch(appliqueRemise(code.toUpperCase()));
        setcode("");
    }

    return(
        <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">
                <h4 className="mb-0">Mon panier</h4>
            </div>
            <div className="card-body">
                {articles.length===0 ? (
                    <div className="alert alert-info text-center mb-0">Votre panier est vide.</div>
                ) : (
                    <>
                        <div className="table-responsive">
                            <table className="table table-bordered table-hover text-center align-middle">
                                <thead className="table-primary">
                                    <tr>
                                        <th>ID</th>
                                        <th>Nom</th>
                                        <th>Prix</th>
                                        <th>Quantité</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {articles.map(article=>(
                                        <tr key={article.id}>
                                            <td>{article.id}</td>
                                            <td>{article.nom}</td>
                                            <td>{Number(article.prix).toFixed(2)} DH</td>
                                            <td>
                                                <input type="number" min="1" className="form-control form-control-sm mx-auto" style={{width:"90px"}} value={article.quantite} onChange={e=>dispatch(modifierArt({...article,quantite:Number(e.target.value)}))} />
                                            </td>
                                            <td>
                                                <button className="btn btn-sm btn-danger" onClick={()=>dispatch(supprimerArt(article.id))}>Supprimer</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <form className="d-flex gap-2 mb-3" onSubmit={remiseAppliquer}>
                            <input type="text" className="form-control" placeholder="Code promo : PROMO10 / PROMO20" value={code} onChange={e=>setcode(e.target.value)} />
                            <button type="submit" className="btn btn-outline-primary">Appliquer</button>
                        </form>
                        <div className="alert alert-info mb-0">
                            <p>Total : {total.toFixed(2)} DH</p>
                            <p>Remise : {remise}%</p>
                            <h5 className="mb-0">Prix total à payer : {totalApres.toFixed(2)} DH</h5>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}