<template>
  <div class="task-column">
    <h3 :class="`title-${statusTitle.toLowerCase()}`">{{ statusTitle }}</h3>
    <el-button type="primary">Add Task</el-button>

    <div v-for="item in task" :key="item.id">
        {{item.taskName}}
    </div>
  </div>
</template>

<script setup>
const props = defineProps(["task", "statusTitle"]);
</script>

<style scoped>
.task-column {
  border: 1px solid rgb(95, 91, 91);
  padding: 10px;
  border-radius: 10px;
}
.task-column h3{
    text-align: center;
}
.title-done {
  color: rgb(14, 228, 14);
}

.title-not-started {
  color: red;
}
.title-in-progress {
  color: rgb(255, 242, 0);
}
</style>
