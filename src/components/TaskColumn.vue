<template>
  <div class="task-column">
    <h3 :class="`title-${statusTitle.toLowerCase()}`">{{ statusTitle }}</h3>
    <el-button type="primary" class="add-btn" @click="dialogVisible"
      >Add Task</el-button
    >

    <TaskCardVue
      v-for="item in task"
      :key="item.id"
      :taskItem="item"
      @delete="handleDelete"
    />
  </div>
</template>

<script setup>
import TaskCardVue from "./TaskCard.vue";
const props = defineProps(["task", "statusTitle"]);

const emit = defineEmits(["handleOpenModal", "deleteTask"]);

const dialogVisible = () => {
  emit("handleOpenModal", props.statusTitle);
};

const handleDelete = (id) => {
  emit("deleteTask", id);
};
</script>

<style scoped>
.task-column {
  border: 1px solid rgb(95, 91, 91);
  padding: 10px;
  border-radius: 10px;
}
.task-column h3 {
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

.add-btn {
  margin: 15px 0px;
  width: 100%;
}
</style>
