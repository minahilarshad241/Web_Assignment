<template>
  <div class="page">
    <AppNav />

    <main class="container main">
      <!-- Welcome Header -->
      <WelcomeHeader :date-label="today" :user-name="user?.name" />

      <!-- Stats -->
      <section class="stats">
        <StatCard :value="myGroups.length" label="My Groups" />
        <StatCard :value="groups.length" label="Total Groups" />
        <StatCard :value="noteCount" label="Notes shared" />
      </section>

      <!-- Actions -->
      <section class="actions">
        <ActionCard
          to="/groups"
          title="View Groups"
          description="Open your groups, chat, share notes, or take a quiz."
          cta-label="Go to groups"
        />
        <ActionCard
          to="/profile"
          title="Profile"
          description="Update your name, bio, and university details."
          cta-label="Edit profile"
        />
        <ActionCard
          title="Logout"
          description="Sign out of StudyNest on this device."
          cta-label="Log out"
          @action="handleLogout"
        />
      </section>

      <!-- Recent groups -->
      <section v-if="myGroups.length" class="recent">
        <h2>Your groups</h2>
        <div class="recent-list">
          <RecentGroupItem
            v-for="g in myGroups"
            :key="g.id"
            :group="g"
            :color="colorFor(g.subject)"
          />
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { computed, h } from 'vue';
import { useRouter, RouterLink } from 'vue-router';
import AppNav from '../components/AppNav.vue';
import { getUser, getGroups, clearUser } from '../store.js';

/* ---------------- Local child components (all in this one file) ----------------
   NOTE: These use render functions (h) instead of string `template:` options.
   String templates require the Vue "compiler-included" build, which most
   Vite + Vue projects do NOT ship (they use the runtime-only build). Using
   `template: '...'` there throws a runtime warning/error and the whole app
   fails to mount => blank page. Render functions work everywhere. */

// 1) WelcomeHeader
const WelcomeHeader = {
  props: {
    dateLabel: { type: String, required: true },
    userName: { type: String, default: '' },
  },
  render() {
    return h('section', { class: 'welcome' }, [
      h('span', { class: 'eyebrow mono' }, this.dateLabel),
      h('h1', null, `Welcome back, ${this.userName || 'there'}.`),
      h('p', { class: 'sub' }, "Here's where your study groups stand today."),
    ]);
  },
};

// 2) StatCard
const StatCard = {
  props: {
    value: { type: [Number, String], required: true },
    label: { type: String, required: true },
  },
  render() {
    return h('div', { class: 'stat card punch-card' }, [
      h('span', { class: 'stat-num mono' }, String(this.value)),
      h('span', { class: 'stat-label' }, this.label),
    ]);
  },
};

// 3) ActionCard (props down, emit up)
const ActionCard = {
  props: {
    title: { type: String, required: true },
    description: { type: String, required: true },
    ctaLabel: { type: String, required: true },
    to: { type: String, default: '' },
  },
  emits: ['action'],
  render() {
    const tag = this.to ? RouterLink : 'button';
    const attrs = {
      class: ['action-card', 'card', 'punch-card', { 'as-button': !this.to }],
      onClick: () => {
        if (!this.to) this.$emit('action');
      },
    };
    if (this.to) attrs.to = this.to;

    return h(tag, attrs, {
      default: () => [
        h('h3', null, this.title),
        h('p', null, this.description),
        h('span', { class: 'go' }, `${this.ctaLabel} →`),
      ],
    });
  },
};

// 4) RecentGroupItem
const RecentGroupItem = {
  props: {
    group: { type: Object, required: true },
    color: { type: String, default: '#8A8272' },
  },
  render() {
    return h(
      RouterLink,
      { to: '/groups', class: 'recent-item card' },
      {
        default: () => [
          h('span', { class: 'recent-dot', style: { background: this.color } }),
          h('div', null, [
            h('strong', null, this.group.name),
            h('span', { class: 'recent-meta mono' }, `${this.group.members} members`),
          ]),
        ],
      }
    );
  },
};

/* ---------------- Parent logic ---------------- */

const router = useRouter();
const user = getUser();
const groups = getGroups();

const myGroups = computed(() => groups.filter((g) => g.joined));
const noteCount = computed(() => groups.reduce((sum, g) => sum + (g.notes?.length || 0), 0));
const today = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });

const palette = { Physics: '#C1622D', 'Computer Science': '#4B7A5C', Economics: '#8A6BB0' };
function colorFor(subject) {
  return palette[subject] || '#8A8272';
}

function handleLogout() {
  clearUser();
  router.push('/login');
}
</script>

<style scoped>
.page { min-height: 100vh; }
.main { padding: 2.4rem 1.5rem 4rem; }

.eyebrow {
  font-size: 0.75rem;
  color: var(--sage);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
.welcome h1 { font-size: 2rem; margin: 0.4rem 0 0.3rem; }
.sub { color: var(--muted); margin: 0; }

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.1rem;
  margin: 2.2rem 0;
}
.stat { padding: 1.3rem 1.4rem 1.4rem 2rem; display: flex; flex-direction: column; gap: 0.3rem; }
.stat-num { font-size: 1.9rem; font-weight: 500; color: var(--ink); }
.stat-label { font-size: 0.85rem; color: var(--muted); }

.actions {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.1rem;
  margin-bottom: 2.4rem;
}
.action-card {
  padding: 1.4rem 1.4rem 1.5rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.action-card:hover { transform: translateY(-2px); }
.action-card h3 { font-size: 1.08rem; }
.action-card p { color: var(--muted); font-size: 0.88rem; margin: 0; line-height: 1.5; }
.go { color: var(--accent); font-size: 0.85rem; font-weight: 600; margin-top: 0.3rem; }
.as-button {
  text-align: left;
  background: var(--card);
  width: 100%;
  font-family: inherit;
  border: 1px solid var(--line);
}

.recent h2 { font-size: 1.15rem; margin-bottom: 1rem; }
.recent-list { display: flex; flex-direction: column; gap: 0.7rem; }
.recent-item {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.9rem 1.1rem;
}
.recent-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
.recent-item strong { display: block; font-size: 0.95rem; }
.recent-meta { color: var(--muted); font-size: 0.78rem; }

@media (max-width: 800px) {
  .stats, .actions { grid-template-columns: 1fr; }
}
</style>