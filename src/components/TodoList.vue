<script setup>
import { storeToRefs } from 'pinia';
import { useTodoStore } from '../stores/todos';

const store = useTodoStore()
const { todos } = storeToRefs(store)
const { toggleTodo, deleteTodo } = store

</script>
<template>
    <div v-for="todo in todos" :key="todo.id">
        <input type="checkbox" :checked="todo.erledigt" @change="toggleTodo(todo.id)" />
        <span>{{ todo.text }}</span>
        <button @click="deleteTodo(todo.id)">🗑️</button>
    </div>
</template>