<template>
  <div class="auth-page">
    <div class="auth-wrap container">
      <router-link to="/" class="brand-back">
        <span class="brand-mark">✦</span> StudyNest
      </router-link>

      <div class="auth-card card punch-card">
        <span class="eyebrow">welcome back</span>
        <h1>Log in</h1>
        <p class="sub">Pick up right where your groups left off.</p>

        <form @submit.prevent="handleSubmit">
          <div class="field">
            <label for="email">Email</label>
            <input
              id="email"
              v-model.trim="email"
              type="email"
              placeholder="you@university.edu"
              required
              autocomplete="email"
            />
          </div>

          <div class="field">
            <label for="password">Password</label>
            <input
              id="password"
              v-model="password"
              type="password"
              placeholder="••••••••"
              required
              minlength="6"
              autocomplete="current-password"
            />
            <span v-if="error" class="error">{{ error }}</span>
          </div>

          <button type="submit" class="btn btn-primary btn-full" :disabled="submitting">
            {{ submitting ? 'Logging in…' : 'Log in' }}
          </button>
        </form>

        <p class="switch">
          Don't have an account?
          <router-link to="/signup">Sign up</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { login } from '../store.js';

const router = useRouter();
const route = useRoute();

const email = ref('');
const password = ref('');
const error = ref('');
const submitting = ref(false);

function handleSubmit() {
  error.value = '';
  if (password.value.length < 6) {
    error.value = 'Password must be at least 6 characters.';
    return;
  }
  submitting.value = true;
  // Mock network delay so the loading state is visible.
  setTimeout(() => {
    login(email.value, password.value);
    submitting.value = false;
    router.push(route.query.redirect || '/dashboard');
  }, 400);
}
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
}
.auth-wrap {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 2.5rem;
  padding-bottom: 3rem;
}
.brand-back {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: 'Fraunces', serif;
  font-weight: 600;
  font-size: 1.15rem;
  margin-bottom: 2.5rem;
  color: var(--ink);
}
.brand-mark { color: var(--accent); }

.auth-card {
  width: 100%;
  max-width: 420px;
  padding: 2.2rem 2.2rem 2rem 2.6rem;
}
.eyebrow {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.75rem;
  color: var(--sage);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
.auth-card h1 { font-size: 1.9rem; margin: 0.4rem 0 0.3rem; }
.sub { color: var(--muted); margin: 0 0 1.6rem; font-size: 0.92rem; }

.btn-full { width: 100%; margin-top: 0.4rem; }

.switch {
  text-align: center;
  margin-top: 1.4rem;
  font-size: 0.9rem;
  color: var(--muted);
}
.switch a { color: var(--accent); font-weight: 600; }
</style>
