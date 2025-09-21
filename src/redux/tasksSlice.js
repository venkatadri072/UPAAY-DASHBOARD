const initialState = {
  items: [],
  filters: {
    category: "all",
    priority: "all",
    due: "all",
    search: "",
  },
};

const ADD_TASK = "tasks/add";
const UPDATE_TASK = "tasks/update";
const DELETE_TASK = "tasks/delete";
const MOVE_TASK = "tasks/move";
const SET_FILTERS = "tasks/setFilters";

export const addTask = (payload) => ({ type: ADD_TASK, payload });
export const updateTask = (payload) => ({ type: UPDATE_TASK, payload });
export const deleteTask = (id) => ({ type: DELETE_TASK, payload: { id } });
export const moveTask = (id, status) => ({ type: MOVE_TASK, payload: { id, status } });
export const setFilters = (filters) => ({ type: SET_FILTERS, payload: filters });

function isOverdue(dateStr) {
  if (!dateStr) return false;
  const d = new Date(dateStr);
  const today = new Date();
  d.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  return d < today;
}
function isUpcoming(dateStr) {
  if (!dateStr) return false;
  const d = new Date(dateStr);
  const today = new Date();
  d.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  return d >= today;
}

export default function reducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TASK: {
      const next = { ...action.payload, id: crypto.randomUUID() };
      return { ...state, items: [next, ...state.items] };
    }
    case UPDATE_TASK: {
      const { id, changes } = action.payload;
      return {
        ...state,
        items: state.items.map((t) => (t.id === id ? { ...t, ...changes } : t)),
      };
    }
    case DELETE_TASK: {
      const { id } = action.payload;
      return { ...state, items: state.items.filter((t) => t.id !== id) };
    }
    case MOVE_TASK: {
      const { id, status } = action.payload;
      return {
        ...state,
        items: state.items.map((t) => (t.id === id ? { ...t, status } : t)),
      };
    }
    case SET_FILTERS: {
      return { ...state, filters: { ...state.filters, ...action.payload } };
    }
    default:
      return state;
  }
}

export const selectColumnTasks = (state, status) => {
  const { items, filters } = state.tasks;
  let filtered = items.filter((t) => t.status === status);
  if (filters.category !== "all") filtered = filtered.filter((t) => t.category === filters.category);
  if (filters.priority !== "all") filtered = filtered.filter((t) => t.priority === filters.priority);
  if (filters.due === "overdue") filtered = filtered.filter((t) => isOverdue(t.dueDate));
  else if (filters.due === "upcoming") filtered = filtered.filter((t) => isUpcoming(t.dueDate));
  if (filters.search)
    filtered = filtered.filter(
      (t) =>
        t.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        (t.description || "").toLowerCase().includes(filters.search.toLowerCase())
    );
  return filtered;
};
