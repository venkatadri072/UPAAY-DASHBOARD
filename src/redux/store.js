import { legacy_createStore as createStore, combineReducers } from "redux";
import { composeWithDevTools } from "@redux-devtools/extension";
import tasksReducer from "./tasksSlice";

const saveToLocalStorage = (state) => {
  try {
    const serialized = JSON.stringify(state);
    localStorage.setItem("appState", serialized);
  } catch {
    // ignore write errors
  }
};

const loadFromLocalStorage = () => {
  try {
    const serialized = localStorage.getItem("appState");
    if (!serialized) return undefined;
    return JSON.parse(serialized);
  } catch {
    return undefined;
  }
};

const rootReducer = combineReducers({
  tasks: tasksReducer,
});

const preloadedState = loadFromLocalStorage();

const store = createStore(rootReducer, preloadedState, composeWithDevTools());

store.subscribe(() => saveToLocalStorage(store.getState()));

export default store;
