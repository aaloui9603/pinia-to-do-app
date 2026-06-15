<script setup>
import { useTodoStore } from '../stores/todos'
import { storeToRefs } from 'pinia'
import { ref } from 'vue'

const store = useTodoStore()
const { offene, erledigte, todos } = storeToRefs(store)
const aktiveFilter = ref('alle')

</script>
<template>

<button @click="aktiveFilter = 'alle'">Alle ({{ todos.length }})</button>
<button @click="aktiveFilter = 'offen'">Offen ({{ offene.length }})</button>
<button @click="aktiveFilter = 'erledigt'">Erledigt ({{ erledigte.length }})</button>

</template>