<template>
  <div class="taskCard">
    <el-card class="task-card" shadow="never">
      <div class="card-header">
        <h4 class="task-title">{{ taskItem.taskName }}</h4>
      </div>

      <p class="description">{{ taskItem.description }}</p>

      <div class="card-footer">
        <el-tag size="small" effect="plain" class="date-tag">
          <i class="el-icon-date"></i> {{ taskItem.date }}
        </el-tag>

        <el-tag
          size="small"
          effect="dark"
          :type="getPriorityType(taskItem.priority)"
          class="priority-tag"
        >
          {{ taskItem.priority }}
        </el-tag>
      </div>
    </el-card>
  </div>
</template>

<script setup>
const props = defineProps(["taskItem"]);

const getPriorityType = (priority) => {
  switch (priority?.toLowerCase()) {
    case 'high': return 'danger';  
    case 'medium': return 'warning'; 
    case 'low': return 'success';  
    default: return 'info';
  }
};
</script>

<style scoped>
.taskCard {
  margin-top: 10px;
}

.task-card {
  background-color: #242424 ;
  border: 1px solid #333333 ;
  border-radius: 10px ;
  color: #e0e0e0;
  margin-bottom: 14px;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.task-card:hover {
  transform: translateY(-3px);
  border-color: #409eff;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4);
}
.card-header {
  margin-bottom: 8px;
}

.task-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: #ffffff;
  line-height: 1.4;
  word-break: break-word;
}

.description {
  margin: 0 0 16px 0;
  font-size: 0.875rem;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 10px;
  border-top: 1px solid #2e2e2e;
}

.date-tag {
  background-color: #2d2d2d;
  border-color: #3a3a3a;
  color: #8c8c8c;
  font-size: 0.75rem;
}

.priority-tag {
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: capitalize;
  border-radius: 6px;
}
</style>
