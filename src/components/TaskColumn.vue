<template>
  <div class="task-column">
    <div class="header-container">
      <h3>{{ statusContainer.statusName }}</h3>
      <div class="header-actions">
        <el-button type="primary" link :icon="Edit" @click="$emit('editContainer', statusContainer)" />
        <el-button
          type="danger"
          link
          :icon="Delete"
          @click="confirmDeleteContainer"
        />
      </div>
    </div>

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
import { ElMessageBox, ElMessage } from "element-plus";
import { Edit, Delete } from "@element-plus/icons-vue";

const props = defineProps(["task", "statusContainer"]);
const emit = defineEmits(["handleOpenModal", "deleteTask", "deleteContainer"]);

const dialogVisible = () => {
  emit("handleOpenModal", { mode: "create", id: props.statusContainer.id });
};

const handleDelete = (id) => {
  emit("deleteTask", id);
};
const handleEdit = (taskItem) => {
  emit("handleOpenModal", { mode: "edit", task: taskItem });
};

const confirmDeleteContainer= ()=>{
   ElMessageBox.confirm(
    "Are you sure you want to delete this Container?",
    "Warning",
    {
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
      type: "warning",
    },
  )
    .then(() => {
      emit("deleteContainer", props.statusContainer.id);
      ElMessage({
        type: "success",
        message: "Container deleted successfully",
      });
    })
    .catch(() => {
      // User cancelled deletion
    });
}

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
.header-container{
  position: relative;
}
.header-actions{
  position: absolute;
  top: 0;
  right: 0;
  display: none;
}
.header-container:hover .header-actions{
  display: block;
}
</style>
