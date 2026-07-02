<template>
  <header class="app-nav">
    <div class="container app-nav-inner">
      <router-link to="/dashboard" class="brand">
        <span class="brand-mark">✦</span> StudyNest
      </router-link>
      <nav class="links">
        <router-link to="/dashboard" class="link" active-class="active">Dashboard</router-link>
        <router-link to="/groups" class="link" active-class="active">Groups</router-link>
        <router-link to="/profile" class="link" active-class="active">Profile</router-link>
      </nav>
      <button class="btn btn-outline btn-sm" @click="handleLogout">Logout</button>
    </div>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { clearUser } from '../store.js';

const router = useRouter();

function handleLogout() {
  clearUser();
  router.push('/login');
}
</script>

<style scoped>
.app-nav {
  border-bottom: 1px solid var(--line);
  background: var(--paper);
  position: sticky;
  top: 0;
  z-index: 10;
}
.app-nav-inner {
  display: flex;
  align-items: center;
  gap: 2rem;
  padding: 1rem 1.5rem;
}
.brand {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-family: 'Fraunces', serif;
  font-weight: 600;
  font-size: 1.05rem;
  color: var(--ink);
  flex-shrink: 0;
}
.brand-mark { color: var(--accent); }
.links {
  display: flex;
  gap: 1.5rem;
  flex: 1;
}
.link {
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--muted);
  padding: 0.4rem 0;
  border-bottom: 2px solid transparent;
}
.link.active,
.link:hover { color: var(--ink); }
.link.active { border-bottom-color: var(--accent); }
.btn-sm { padding: 0.5rem 1rem; font-size: 0.88rem; }

@media (max-width: 640px) {
  .app-nav-inner { gap: 1rem; flex-wrap: wrap; }
  .links { gap: 1rem; }
}
</style>
