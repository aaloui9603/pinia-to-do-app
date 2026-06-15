<script setup>
  import TodoInput from './components/TodoInput.vue';
  import TodoFilter from './components/TodoFilter.vue';
  import TodoList from './components/TodoList.vue';
  


</script>

<template>
  <div class="min-h-screen bg-gray-100 flex flex-col items-center py-10">
   <div class="bg-white rounded-xl shadow-md p-6 w-full max-w-lg">
      <h1 class="text-2xl font-bold text-center text-indigo-600 mb-6">
        📝 Meine Todo-Liste 
      </h1>
      <TodoInput />

      <div class="my-4">
        <TodoFilter />
      </div>

      <TodoList />
    </div>
  </div>
    
</template>
