<template>
  <div class="task-column">
    <h3>{{ statusContainer.statusName }}</h3>
    <el-button type="primary" class="add-btn" @click="dialogVisible"
      >Add Task</el-button
    >

    <TaskCardVue
      v-for="item in task"
      :key="item.id"
      :taskItem="item"
      @delete="handleDelete"
      @edit="handleEdit"
    />
  </div>
</template>

<script setup>
import TaskCardVue from "./TaskCard.vue";
const props = defineProps(["task", "statusContainer"]);

const emit = defineEmits(["handleOpenModal", "deleteTask"]);

const dialogVisible = () => {
  emit("handleOpenModal", { mode: "create", id: props.statusContainer.id });
};

const handleDelete = (id) => {
  emit("deleteTask", id);
};
const handleEdit = (taskItem) => {
  emit("handleOpenModal", { mode: "edit", task: taskItem });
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
  color: rgb(23, 228, 255);
  text-transform: capitalize;
}

.add-btn {
  margin: 15px 0px;
  width: 100%;
}
</style>
