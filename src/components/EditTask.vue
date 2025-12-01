<template>
  <div class="container">
    <h2>Edit Task</h2>

    <div class="form">
      <label>Title</label>
      <input v-model="task.title" class="task-input"/>

      <label>Description</label>
      <textarea v-model="task.description" class="task-input"></textarea>

      <label>Deadline</label>
      <input type="date" v-model="task.deadline" class="task-input" />

      <div class="buttons">
        <button class="save-btn" @click="saveTask">Save Changes</button>
        <button class="back-btn" @click="$router.push('/')">Back</button>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  props: ["id"],

  data() {
    return {
      api: "https://todobackend-yfa9.onrender.com",
      task: {}
    };
  },

  async created() {
    const res = await axios.get(`${this.api}/tasks`);
    this.task = res.data.find(t => t.id == this.id) || {};
  },

  methods: {
    async saveTask() {
      await axios.put(`${this.api}/tasks/${this.id}`, this.task);
      this.$router.push("/");
    }
  }
};
</script>

<style>
.container {
  max-width: 500px;
  margin: 50px auto;
  padding: 25px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

h2 {
  text-align: center;
  margin-bottom: 20px;
  color: #333;
}

.form label {
  font-weight: bold;
  display: block;
  margin-top: 12px;
  margin-bottom: 4px;
  color: #555;
}

.task-input {
  width: 100%;
  padding: 10px 12px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 14px;
}

textarea.task-input {
  resize: vertical;
  min-height: 60px;
}

.buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
}

.save-btn {
  background: #42b883;
  border: none;
  color: #fff;
  padding: 10px 18px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  transition: background 0.2s;
}

.save-btn:hover {
  background: #36946a;
}

.back-btn {
  background: #aaa;
  border: none;
  color: #fff;
  padding: 10px 18px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
}

.back-btn:hover {
  background: #888;
}
</style>
