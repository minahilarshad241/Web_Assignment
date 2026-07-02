<template>
  <div class="page">
    <AppNav />

    <main class="container main">
      <button class="back-link" @click="router.push('/dashboard')">← Back to Dashboard</button>

      <section class="profile-head">
        <div class="avatar mono">{{ initials }}</div>
        <div>
          <span class="eyebrow mono">profile</span>
          <h1>{{ form.name || 'Your profile' }}</h1>
        </div>
      </section>

      <form class="card punch-card profile-form" @submit.prevent="handleSave">
        <div class="field">
          <label for="name">Full name</label>
          <input id="name" v-model.trim="form.name" type="text" required />
        </div>

        <div class="field">
          <label for="email">Email</label>
          <input id="email" v-model.trim="form.email" type="email" required />
        </div>

        <div class="field">
          <label for="university">University</label>
          <input id="university" v-model.trim="form.university" type="text" placeholder="e.g. Punjab University" />
        </div>

        <div class="field">
          <label for="bio">Bio</label>
          <textarea id="bio" v-model.trim="form.bio" rows="3" placeholder="A line about what you're studying…"></textarea>
        </div>

        <div class="form-actions">
          <span v-if="saved" class="saved-msg">Profile updated.</span>
          <button type="submit" class="btn btn-primary">Save changes</button>
        </div>
      </form>
    </main>
  </div>
</template>

<script setup>
import { reactive, ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import AppNav from '../components/AppNav.vue';
import { getUser, updateProfile } from '../store.js';

const router = useRouter();
const user = getUser() || {};

const form = reactive({
  name: user.name || '',
  email: user.email || '',
  university: user.university || '',
  bio: user.bio || '',
});

const saved = ref(false);

const initials = computed(() =>
  (form.name || '?')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
);

function handleSave() {
  updateProfile({ ...form });
  saved.value = true;
  setTimeout(() => (saved.value = false), 2200);
}
</script>

<style scoped>
.page { min-height: 100vh; }
.main { padding: 2.4rem 1.5rem 4rem; max-width: 640px; margin: 0 auto; }

.back-link { background: none; border: none; color: var(--muted); font-size: 0.88rem; margin-bottom: 1.4rem; padding: 0; }
.back-link:hover { color: var(--ink); }

.profile-head { display: flex; align-items: center; gap: 1.1rem; margin-bottom: 1.8rem; }
.avatar {
  width: 56px; height: 56px; border-radius: 50%;
  background: var(--ink); color: var(--paper);
  display: flex; align-items: center; justify-content: center;
  font-size: 1.1rem; font-weight: 600;
}
.eyebrow { font-size: 0.75rem; color: var(--sage); text-transform: uppercase; letter-spacing: 0.08em; }
.profile-head h1 { font-size: 1.5rem; margin: 0.2rem 0 0; }

.profile-form { padding: 1.8rem 1.8rem 1.8rem 2.4rem; }
.form-actions { display: flex; align-items: center; justify-content: flex-end; gap: 1rem; }
.saved-msg { color: var(--sage); font-size: 0.88rem; font-weight: 600; }
</style>
