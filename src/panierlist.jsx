import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { supprimerArt,modifierArt,appliqueRemise } from "./actions";

export default function Panierlist(){
    const {articles,remise} = useSelector(state=>state);
    const dispatch = useDispatch();
    const [code,setcode]=useState("")

    const total = articles.reduce((s,a)=>s + (a.prix * a.quantite),0)
    const totalApres = total - (total * remise / 100)

    function remiseAppliquer(e){
        e.preventDefault()
        if (code.toUpperCase() != "PROMO10" && code.toUpperCase() != "PROMO20") {
            alert("Code de réduction invalide !")
            return;
        }
        dispatch(appliqueRemise(code.toUpperCase()))
    }

    return(
       <div>
        <div className="card">
            <div className="card-body">
                <h2 className="mb-3">Mon panier</h2>

                <table className="table table-striped table-bordered align-middle">
                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Nom</th>
                            <th>Prix</th>
                            <th>Quantité</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {articles.map((article) => (
                            <tr key={article.id}>
                                <td>{article.id}</td>
                                <td>{article.nom}</td>
                                <td>{article.prix} DT</td>
                                <td>
                                    <input
                                        type="number"
                                        min="1"
                                        className="form-control form-control-sm"
                                        style={{width:"90px"}}
                                        value={article.quantite}
                                        onChange={(e)=>dispatch(modifierArt({...article,quantite:Number(e.target.value)}))}
                                    />
                                </td>
                                <td>
                                    <button className="btn btn-sm btn-danger" onClick={() => dispatch(supprimerArt(article.id))}>Supprimer</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <form className="d-flex gap-2 mb-3" onSubmit={remiseAppliquer}>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Code de réduction (PROMO10 / PROMO20)"
                        value={code}
                        onChange={(e)=>setcode(e.target.value)}
                    />
                    <button type="submit" className="btn btn-outline-primary">Appliquer</button>
                </form>

                <div className="alert alert-info mb-0">
                    <p>Total : {total.toFixed(2)} DT</p>
                    <p>Remise : {remise}%</p>
                    <p className="mb-0"><strong>Prix total à payer : {totalApres.toFixed(2)} DT</strong></p>
                </div>
            </div>
        </div>
       </div>
    )
}
