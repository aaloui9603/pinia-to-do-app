<script setup>
import { ref } from 'vue'
import { useTodoStore } from '../stores/todos'

const store = useTodoStore()

const neuerText = ref('')

function todoHinzufuegen() {
    store.addTodo(neuerText.value)
    neuerText.value = ''
}

</script>
<template>

<input v-model="neuerText" placeholder="Neues Todo..." />
<button
class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
@click="todoHinzufuegen">
Hinzufügen</button>

</template>
<style lang="scss">
</style>