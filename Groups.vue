<template>
  <div class="page">
    <AppNav />

    <main class="container main">
      <template v-if="!activeGroup">
        <section class="head">
          <div>
            <span class="eyebrow mono">groups</span>
            <h1>Your groups</h1>
          </div>
          <div class="head-actions">
            <button class="btn btn-outline" @click="showJoin = true">Join group</button>
            <button class="btn btn-primary" @click="showCreate = true">Create group</button>
          </div>
        </section>

        <section v-if="myGroups.length" class="grid">
          <button v-for="g in myGroups" :key="g.id" class="group-card card punch-card" @click="openGroup(g)">
            <span class="tag" :style="{ color: colorFor(g.subject), borderColor: colorFor(g.subject) }">{{ g.subject }}</span>
            <h3>{{ g.name }}</h3>
            <div class="group-meta mono">
              <span>{{ g.members }} members</span>
              <span>{{ g.notes.length }} notes</span>
            </div>
          </button>
        </section>
        <p v-else class="empty">You haven't joined any groups yet. Create one, or join with a group code.</p>

        <section v-if="otherGroups.length">
          <h2 class="section-title">Discover more groups</h2>
          <div class="grid">
            <div v-for="g in otherGroups" :key="g.id" class="group-card card punch-card">
              <span class="tag" :style="{ color: colorFor(g.subject), borderColor: colorFor(g.subject) }">{{ g.subject }}</span>
              <h3>{{ g.name }}</h3>
              <div class="group-meta mono"><span>{{ g.members }} members</span></div>
              <button class="btn btn-outline btn-sm join-btn" @click="quickJoin(g)">Join</button>
            </div>
          </div>
        </section>
      </template>

      <!-- Group detail -->
      <template v-else>
        <button class="back-link" @click="activeGroup = null">← All groups</button>
        <section class="detail-head">
          <div>
            <span class="tag" :style="{ color: colorFor(activeGroup.subject), borderColor: colorFor(activeGroup.subject) }">{{ activeGroup.subject }}</span>
            <h1>{{ activeGroup.name }}</h1>
            <span class="mono members-line">{{ activeGroup.members }} members · code: {{ activeGroup.id }}</span>
          </div>
        </section>

        <div class="tabs">
          <button v-for="t in tabs" :key="t" class="tab" :class="{ active: tab === t }" @click="tab = t">{{ t }}</button>
        </div>

        <!-- Chat -->
        <section v-if="tab === 'Chat'" class="tab-panel">
          <div class="chat-log">
            <div v-for="m in activeGroup.chat" :key="m.id" class="chat-msg" :class="{ me: m.author === 'You' }">
              <span class="chat-author">{{ m.author }}</span>
              <p>{{ m.text }}</p>
            </div>
            <p v-if="!activeGroup.chat.length" class="empty">No messages yet — say hello.</p>
          </div>
          <form class="chat-form" @submit.prevent="sendMessage">
            <input v-model.trim="chatDraft" type="text" placeholder="Write a message…" required />
            <button type="submit" class="btn btn-primary btn-sm">Send</button>
          </form>
        </section>

        <!-- Notes -->
        <section v-if="tab === 'Notes'" class="tab-panel">
          <form class="note-form card" @submit.prevent="addNote">
            <div class="field">
              <label for="note-title">Note title</label>
              <input id="note-title" v-model.trim="noteTitle" type="text" placeholder="e.g. Chapter 4 summary" required />
            </div>
            <div class="field">
              <label for="note-body">Note</label>
              <textarea id="note-body" v-model.trim="noteBody" rows="3" placeholder="Write the note…" required></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-sm">Add note</button>
          </form>
          <div class="notes-list">
            <div v-for="n in activeGroup.notes" :key="n.id" class="note card punch-card">
              <h3>{{ n.title }}</h3>
              <p>{{ n.body }}</p>
            </div>
            <p v-if="!activeGroup.notes.length" class="empty">No notes shared yet.</p>
          </div>
        </section>

        <!-- Quiz -->
        <section v-if="tab === 'Quiz'" class="tab-panel">
          <div v-if="activeGroup.quiz.length" class="quiz-list">
            <div v-for="(q, qi) in activeGroup.quiz" :key="q.id" class="quiz card punch-card">
              <h3>{{ qi + 1 }}. {{ q.q }}</h3>
              <div class="options">
                <label v-for="(opt, oi) in q.options" :key="oi" class="option" :class="optionClass(q, oi)">
                  <input
                    type="radio"
                    :name="'q-' + q.id"
                    :value="oi"
                    v-model="answers[q.id]"
                    :disabled="submittedQuiz"
                  />
                  {{ opt }}
                </label>
              </div>
            </div>
            <button v-if="!submittedQuiz" class="btn btn-primary" @click="submittedQuiz = true">Submit quiz</button>
            <p v-else class="empty">Score: {{ score }} / {{ activeGroup.quiz.length }}</p>
          </div>
          <p v-else class="empty">No quiz has been created for this group yet.</p>
        </section>
      </template>
    </main>

    <!-- Create group modal -->
    <div v-if="showCreate" class="overlay" @click.self="showCreate = false">
      <form class="modal card" @submit.prevent="handleCreate">
        <h3>Create a group</h3>
        <div class="field">
          <label for="g-name">Group name</label>
          <input id="g-name" v-model.trim="newGroupName" type="text" placeholder="e.g. Chemistry Lab Partners" required />
        </div>
        <div class="field">
          <label for="g-subject">Subject</label>
          <input id="g-subject" v-model.trim="newGroupSubject" type="text" placeholder="e.g. Chemistry" required />
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-ghost" @click="showCreate = false">Cancel</button>
          <button type="submit" class="btn btn-primary">Create</button>
        </div>
      </form>
    </div>

    <!-- Join group modal -->
    <div v-if="showJoin" class="overlay" @click.self="showJoin = false">
      <form class="modal card" @submit.prevent="handleJoin">
        <h3>Join a group</h3>
        <div class="field">
          <label for="g-code">Group name or code</label>
          <input id="g-code" v-model.trim="joinCode" type="text" placeholder="e.g. eco150" required />
          <span v-if="joinError" class="error">{{ joinError }}</span>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-ghost" @click="showJoin = false">Cancel</button>
          <button type="submit" class="btn btn-primary">Join</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import AppNav from '../components/AppNav.vue';
import { getGroups, saveGroups, createGroup, joinGroupByCode } from '../store.js';

const groups = ref(getGroups());
const myGroups = computed(() => groups.value.filter((g) => g.joined));
const otherGroups = computed(() => groups.value.filter((g) => !g.joined));

const palette = { Physics: '#C1622D', 'Computer Science': '#4B7A5C', Economics: '#8A6BB0' };
function colorFor(subject) {
  return palette[subject] || '#8A8272';
}

const activeGroup = ref(null);
const tabs = ['Chat', 'Notes', 'Quiz'];
const tab = ref('Chat');

function openGroup(g) {
  activeGroup.value = g;
  tab.value = 'Chat';
  submittedQuiz.value = false;
  Object.keys(answers).forEach((k) => delete answers[k]);
}

function persist() {
  saveGroups(groups.value);
}

// Chat
const chatDraft = ref('');
function sendMessage() {
  if (!chatDraft.value) return;
  activeGroup.value.chat.push({ id: Date.now(), author: 'You', text: chatDraft.value });
  chatDraft.value = '';
  persist();
}

// Notes
const noteTitle = ref('');
const noteBody = ref('');
function addNote() {
  activeGroup.value.notes.push({ id: Date.now(), title: noteTitle.value, body: noteBody.value });
  noteTitle.value = '';
  noteBody.value = '';
  persist();
}

// Quiz
const answers = reactive({});
const submittedQuiz = ref(false);
const score = computed(() =>
  activeGroup.value
    ? activeGroup.value.quiz.reduce((sum, q) => sum + (answers[q.id] === q.answer ? 1 : 0), 0)
    : 0
);
function optionClass(q, oi) {
  if (!submittedQuiz.value) return {};
  return {
    correct: oi === q.answer,
    picked: answers[q.id] === oi && oi !== q.answer,
  };
}

// Create / Join
const showCreate = ref(false);
const showJoin = ref(false);
const newGroupName = ref('');
const newGroupSubject = ref('');
const joinCode = ref('');
const joinError = ref('');

function handleCreate() {
  createGroup(newGroupName.value, newGroupSubject.value);
  groups.value = getGroups();
  newGroupName.value = '';
  newGroupSubject.value = '';
  showCreate.value = false;
}

function handleJoin() {
  joinError.value = '';
  const found = joinGroupByCode(joinCode.value);
  if (!found) {
    joinError.value = 'No group found with that name or code.';
    return;
  }
  groups.value = getGroups();
  joinCode.value = '';
  showJoin.value = false;
}

function quickJoin(g) {
  g.joined = true;
  persist();
}
</script>

<style scoped>
.page { min-height: 100vh; }
.main { padding: 2.4rem 1.5rem 4rem; }

.eyebrow { font-size: 0.75rem; color: var(--sage); text-transform: uppercase; letter-spacing: 0.08em; }
.head { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 1.8rem; gap: 1rem; flex-wrap: wrap; }
.head h1 { font-size: 1.9rem; margin: 0.3rem 0 0; }
.head-actions { display: flex; gap: 0.7rem; }

.section-title { font-size: 1.1rem; margin: 2.4rem 0 1rem; }

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 1.1rem;
}
.group-card {
  text-align: left;
  padding: 1.3rem 1.3rem 1.4rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
  background: var(--card);
}
.group-card h3 { font-size: 1.05rem; margin: 0; }
.tag {
  align-self: flex-start;
  font-size: 0.72rem;
  padding: 0.2rem 0.55rem;
  border: 1px solid;
  border-radius: 999px;
  font-weight: 600;
}
.group-meta { display: flex; gap: 0.9rem; color: var(--muted); font-size: 0.78rem; }
.join-btn { align-self: flex-start; margin-top: 0.3rem; }

.empty { color: var(--muted); font-size: 0.92rem; }

.back-link { background: none; border: none; color: var(--muted); font-size: 0.88rem; margin-bottom: 1rem; padding: 0; }
.back-link:hover { color: var(--ink); }
.detail-head { margin-bottom: 1.4rem; }
.detail-head h1 { font-size: 1.7rem; margin: 0.3rem 0 0.3rem; }
.members-line { color: var(--muted); font-size: 0.8rem; }

.tabs { display: flex; gap: 0.4rem; border-bottom: 1px solid var(--line); margin-bottom: 1.6rem; }
.tab {
  background: none; border: none; padding: 0.6rem 1rem;
  font-size: 0.9rem; font-weight: 600; color: var(--muted);
  border-bottom: 2px solid transparent;
}
.tab.active { color: var(--ink); border-bottom-color: var(--accent); }

.tab-panel { max-width: 640px; }

.chat-log { display: flex; flex-direction: column; gap: 0.8rem; margin-bottom: 1.2rem; }
.chat-msg { background: var(--card); border: 1px solid var(--line); border-radius: 10px; padding: 0.6rem 0.9rem; max-width: 80%; }
.chat-msg.me { align-self: flex-end; background: var(--sage-soft); border-color: transparent; }
.chat-author { font-size: 0.75rem; font-weight: 700; color: var(--accent); }
.chat-msg p { margin: 0.15rem 0 0; font-size: 0.92rem; }
.chat-form { display: flex; gap: 0.6rem; }
.chat-form input { flex: 1; padding: 0.65rem 0.85rem; border: 1.5px solid var(--line); border-radius: 8px; }

.note-form { padding: 1.2rem 1.3rem; margin-bottom: 1.4rem; }
.notes-list { display: flex; flex-direction: column; gap: 0.9rem; }
.note { padding: 1.1rem 1.2rem 1.2rem 1.9rem; }
.note h3 { font-size: 1rem; margin-bottom: 0.35rem; }
.note p { margin: 0; color: var(--ink-soft); font-size: 0.9rem; line-height: 1.5; }

.quiz-list { display: flex; flex-direction: column; gap: 1.2rem; }
.quiz { padding: 1.2rem 1.3rem 1.3rem 2rem; }
.quiz h3 { font-size: 0.98rem; margin-bottom: 0.8rem; }
.options { display: flex; flex-direction: column; gap: 0.5rem; }
.option { display: flex; align-items: center; gap: 0.6rem; font-size: 0.9rem; padding: 0.4rem 0.6rem; border-radius: 6px; }
.option.correct { background: var(--sage-soft); }
.option.picked { background: #F3D8D3; }

.overlay {
  position: fixed; inset: 0; background: rgba(30,42,68,0.35);
  display: flex; align-items: center; justify-content: center; padding: 1rem; z-index: 20;
}
.modal { width: 100%; max-width: 400px; padding: 1.8rem; }
.modal h3 { margin-bottom: 1.1rem; }
.modal-actions { display: flex; justify-content: flex-end; gap: 0.6rem; margin-top: 0.4rem; }
.btn-sm { padding: 0.55rem 1rem; font-size: 0.85rem; }
</style>
