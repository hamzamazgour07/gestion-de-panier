import { PANIER_ACTIONS } from "./types";

const initialisationState={
    articles:[],
    remise:0
}
export default function panierreducer(state=initialisationState,action) {
    switch (action.type) {
        case PANIER_ACTIONS.AJOUTER_ART:
            return {...state,articles:[...state.articles,action.payload]}
        case PANIER_ACTIONS.DELETE_ART:
            return {...state,articles:state.articles.filter((a)=>a.id!==action.payload)}
        case PANIER_ACTIONS.MODIFIER_ART:
            return {...state,articles:state.articles.map((a)=>a.id===action.payload.id?{...a,...action.payload}:a)};
        case PANIER_ACTIONS.REMISE:
            return {...state,remise:action.payload}
        default:
            return state;
    }
}
