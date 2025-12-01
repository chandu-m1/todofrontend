import { createApp } from 'vue'
import App from './App.vue'
import HomeComponent from "./components/HomeComponent.vue";
import EditTask from "./components/EditTask.vue";
import { createRouter, createWebHistory } from "vue-router";

// Define routes
const routes = [
  { path: "/", component: HomeComponent },
  { path: "/edit/:id", component: EditTask, props: true }
];

// Create router
const router = createRouter({
  history: createWebHistory(),
  routes
});


createApp(App).use(router).mount('#app')
