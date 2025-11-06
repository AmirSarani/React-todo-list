// import { title } from "process";
import { create } from "zustand";

type Todo = {
  todo: {
    id: string;
    title: string;
  }[];
  setTodo: (todo: { id: string; title: string }) => void;
  clearAllItem: () => void;
  clearOneItem: (id: string) => void;
  editInput: (id: string, newTitle: string) => void;
};

export const useTodo = create<Todo>()((set) => ({
  todo: [],
  setTodo: (newTodo) => set((todos) => ({ todo: [...todos.todo, newTodo] })),
  clearAllItem: () => set({ todo: [] }),
  clearOneItem: (id) =>
    set((previous) => ({
      todo: previous.todo.filter((allItem) => allItem.id !== id),
    })),
  editInput: (id, newTitle) =>
    set((previous) => ({
      todo: previous.todo.map((item) =>
        item.id === id ? { ...item, title: newTitle } : item
      ),
    })),
}));
