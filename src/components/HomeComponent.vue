<template>
  <div class="container">
    <h1 class="title">To-Do App</h1>

    <div class="input-area">
      <input v-model="newTask" placeholder="Task title..." class="task-input" />
      <input type="date" v-model="newDeadline" class="task-input"/>
      <textarea v-model="newDescription" placeholder="Description..." class="task-input" />
      <button class="add-btn" @click="addTask">Add</button>
    </div>

    <ul class="task-list">
      <li v-for="task in tasks" :key="task.id" class="task-item">
        <div class="left">
          <input type="checkbox" v-model="task.completed" @change="updateTask(task)" />
          <div>
            <span :class="{ done: task.completed }">{{ task.title }}</span>
            <div class="meta">
              <small>Description: {{ task.description || "None" }}</small><br>
              <small>Deadline: {{ task.deadline || "None" }}</small>
            </div>
          </div>
        </div>

        <div class="actions">
          <button @click="$router.push('/edit/' + task.id)" class="modify-btn">Modify</button>
          <button @click="deleteTask(task.id)" class="delete-btn">✖</button>
        </div>
      </li>
    </ul>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      tasks: [],
      newTask: "",
      newDeadline: "",
      newDescription: "",
      api: "https://todobackend-yfa9.onrender.com"
    };
  },

  created() {
    this.loadTasks();
  },

  methods: {
    async loadTasks() {
      const res = await axios.get(`${this.api}/tasks`);
      this.tasks = res.data;
    },

    async addTask() {
      if (!this.newTask.trim()) return;

      const res = await axios.post(`${this.api}/tasks`, {
        title: this.newTask,
        deadline: this.newDeadline,
        description: this.newDescription
      });

      this.tasks.push(res.data);

      this.newTask = "";
      this.newDeadline = "";
      this.newDescription = "";
    },

    async updateTask(task) {
      await axios.put(`${this.api}/tasks/${task.id}`, task);
    },

    async deleteTask(id) {
      await axios.delete(`${this.api}/tasks/${id}`);
      this.tasks = this.tasks.filter(t => t.id !== id);
    }
  }
};
</script>

<style>
/* Container */
.container {
  max-width: 600px;
  margin: 40px auto;
  padding: 25px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

.title {
  text-align: center;
  color: #333;
  margin-bottom: 20px;
}

/* Input area */
.input-area {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
}

.task-input {
  flex: 1;
  padding: 10px 12px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 14px;
}

.add-btn {
  padding: 10px 18px;
  background: #42b883;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.2s;
}

.add-btn:hover {
  background: #36946a;
}

/* Task list */
.task-list {
  list-style: none;
  padding: 0;
}

.task-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f7f7f7;
  border-radius: 8px;
  padding: 12px 16px;
  margin-bottom: 12px;
  transition: transform 0.1s;
}

.task-item:hover {
  transform: translateY(-2px);
}

.left {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.done {
  text-decoration: line-through;
  color: #999;
}

.meta {
  font-size: 12px;
  color: #555;
  margin-top: 2px;
}

/* Action buttons */
.actions {
  display: flex;
  gap: 8px;
}

.modify-btn {
  background: #ffa500;
  border: none;
  color: #fff;
  padding: 6px 10px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
}

.modify-btn:hover {
  background: #cc8400;
}

.delete-btn {
  background: #ff4d4f;
  border: none;
  color: #fff;
  padding: 6px 10px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
}

.delete-btn:hover {
  background: #d9363e;
}
</style>
