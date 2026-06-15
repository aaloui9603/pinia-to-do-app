import { defineStore } from 'pinia'

export const useTodoStore = defineStore ('todo', {
    state: () => ({
        todos: []
    }),

    actions: {
        addTodo(text) {
            this.todos.push({
                id: Date.now(),
                text: text,
                erledigt: false
        })          
        }, 
        toggleTodo(id) {
            const todo = this.todos.find(t => t.id === id)
            todo.erledigt = !todo.erledigt
        },
        deleteTodo(id) {
            this.todos = this.todos.filter(t => t.id !== id)
        }
    },

    getters: {
        offene: (state) => state.todos.filter(t => t.erledigt === false),
        erledigte: (state) => state.todos.filter(t => t.erledigt === true)
    }
})