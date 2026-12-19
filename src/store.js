import { legacy_createStore as createStore } from "redux";
import panierreducer from "./reducer";
const store = createStore(panierreducer);
export default store ;
