import { PANIER_ACTIONS } from "./types";

export const ajouArt=(article) =>({
    type:PANIER_ACTIONS.AJOUTER_ART,
    payload:article
})
export const supprimerArt=(id) =>({
    type:PANIER_ACTIONS.DELETE_ART,
    payload:id
})
export const modifierArt=(article) =>({
    type:PANIER_ACTIONS.MODIFIER_ART,
    payload:article
})
export const appliqueRemise=(code) =>({
    type:PANIER_ACTIONS.REMISE,
    payload:code==="PROMO10"?10:code==="PROMO20"?20:0
})
