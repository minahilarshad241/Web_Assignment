<template>
  <div class="auth-page">
    <div class="auth-wrap container">
      <router-link to="/" class="brand-back">
        <span class="brand-mark">✦</span> StudyNest
      </router-link>

      <div class="auth-card card punch-card">
        <span class="eyebrow">get started</span>
        <h1>Create your account</h1>
        <p class="sub">Takes less than a minute. No credit card, obviously.</p>

        <form @submit.prevent="handleSubmit">
          <div class="field">
            <label for="name">Full name</label>
            <input id="name" v-model.trim="name" type="text" placeholder="Ayesha Khan" required autocomplete="name" />
          </div>

          <div class="field">
            <label for="email">Email</label>
            <input id="email" v-model.trim="email" type="email" placeholder="you@university.edu" required autocomplete="email" />
          </div>

          <div class="field">
            <label for="password">Password</label>
            <input
              id="password"
              v-model="password"
              type="password"
              placeholder="At least 6 characters"
              required
              minlength="6"
              autocomplete="new-password"
            />
          </div>

          <div class="field">
            <label for="confirm">Confirm password</label>
            <input id="confirm" v-model="confirm" type="password" placeholder="Repeat your password" required />
            <span v-if="error" class="error">{{ error }}</span>
          </div>

          <button type="submit" class="btn btn-primary btn-full" :disabled="submitting">
            {{ submitting ? 'Creating account…' : 'Create account' }}
          </button>
        </form>

        <p class="switch">
          Already have an account?
          <router-link to="/login">Log in</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { signup } from '../store.js';

const router = useRouter();

const name = ref('');
const email = ref('');
const password = ref('');
const confirm = ref('');
const error = ref('');
const submitting = ref(false);

function handleSubmit() {
  error.value = '';
  if (password.value !== confirm.value) {
    error.value = 'Passwords don\'t match.';
    return;
  }
  if (password.value.length < 6) {
    error.value = 'Password must be at least 6 characters.';
    return;
  }
  submitting.value = true;
  setTimeout(() => {
    signup(name.value, email.value, password.value);
    submitting.value = false;
    router.push('/dashboard');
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
  max-width: 440px;
  padding: 2.2rem 2.2rem 2rem 2.6rem;
}
.eyebrow {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.75rem;
  color: var(--sage);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
.auth-card h1 { font-size: 1.7rem; margin: 0.4rem 0 0.3rem; }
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
