<template>
  <div class="home">
    <header class="home-nav container">
      <div class="brand">
        <span class="brand-mark">✦</span>
        <span>StudyNest</span>
      </div>
      <nav class="nav-actions">
        <router-link to="/login" class="btn btn-ghost">Log in</router-link>
        <router-link to="/signup" class="btn btn-primary">Sign up</router-link>
      </nav>
    </header>

    <section class="hero container">
      <div class="hero-copy">
        <span class="eyebrow">for students who study better together</span>
        <h1>One nest for every<br />study group you're in.</h1>
        <p class="lead">
          Keep your groups, notes, chats and quizzes in one place — instead of
          scattered across five different apps and a dozen screenshots.
        </p>
        <div class="hero-actions">
          <router-link to="/signup" class="btn btn-primary btn-lg">Create your account</router-link>
          <router-link to="/login" class="btn btn-outline btn-lg">I already have one</router-link>
        </div>
      </div>

      <div class="hero-card card punch-card">
        <div class="hero-card-top mono">TODAY · PHYSICS 201</div>
        <h3>Mechanics review</h3>
        <ul class="hero-list">
          <li><span class="dot dot-sage"></span> 8 members online</li>
          <li><span class="dot dot-accent"></span> 3 new notes shared</li>
          <li><span class="dot"></span> Quiz closes in 2 hours</li>
        </ul>
      </div>
    </section>

    <section class="features container">
      <div class="feature card punch-card">
        <span class="feature-num mono">01</span>
        <h3>Groups</h3>
        <p>Create a group or join one with a code — everyone lands in the same shared space.</p>
      </div>
      <div class="feature card punch-card">
        <span class="feature-num mono">02</span>
        <h3>Chat &amp; Notes</h3>
        <p>Talk through problems and keep the notes that come out of it, right next to each other.</p>
      </div>
      <div class="feature card punch-card">
        <span class="feature-num mono">03</span>
        <h3>Quizzes</h3>
        <p>Turn shared notes into quick quizzes so the group can check what actually stuck.</p>
      </div>
    </section>

    <footer class="home-footer container">
      <span>© 2026 StudyNest</span>
      <span class="mono">built for students, by students</span>
    </footer>
  </div>
</template>

<script setup>
</script>

<style scoped>
.home-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 1.6rem;
}
.brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: 'Fraunces', serif;
  font-weight: 600;
  font-size: 1.25rem;
  color: var(--ink);
}
.brand-mark { color: var(--accent); }
.nav-actions { display: flex; gap: 0.6rem; }

.hero {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 3rem;
  align-items: center;
  padding: 4.5rem 1.5rem 5rem;
}
.eyebrow {
  display: inline-block;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.78rem;
  color: var(--sage);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 1rem;
}
.hero-copy h1 {
  font-size: 3rem;
  line-height: 1.08;
  color: var(--ink);
}
.lead {
  color: var(--ink-soft);
  font-size: 1.08rem;
  line-height: 1.6;
  max-width: 34rem;
  margin: 1.2rem 0 2rem;
}
.hero-actions { display: flex; gap: 0.8rem; flex-wrap: wrap; }
.btn-lg { padding: 0.85rem 1.6rem; font-size: 1rem; }

.hero-card {
  padding: 1.6rem 1.6rem 1.8rem;
  transform: rotate(1.2deg);
}
.hero-card-top {
  font-size: 0.72rem;
  color: var(--muted);
  letter-spacing: 0.06em;
  margin-bottom: 0.6rem;
}
.hero-card h3 { font-size: 1.3rem; margin-bottom: 1rem; }
.hero-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.7rem; }
.hero-list li { display: flex; align-items: center; gap: 0.6rem; font-size: 0.92rem; color: var(--ink-soft); }
.dot { width: 8px; height: 8px; border-radius: 50%; background: var(--line); flex-shrink: 0; }
.dot-sage { background: var(--sage); }
.dot-accent { background: var(--accent); }

.features {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.4rem;
  padding-bottom: 5rem;
}
.feature { padding: 1.6rem 1.6rem 1.8rem 2.1rem; }
.feature-num { color: var(--accent-soft); font-size: 0.85rem; display: block; margin-bottom: 0.6rem; }
.feature h3 { font-size: 1.15rem; margin-bottom: 0.5rem; }
.feature p { color: var(--muted); font-size: 0.92rem; line-height: 1.55; margin: 0; }

.home-footer {
  display: flex;
  justify-content: space-between;
  padding: 1.6rem 1.5rem 2rem;
  border-top: 1px solid var(--line);
  color: var(--muted);
  font-size: 0.85rem;
}

@media (max-width: 800px) {
  .hero { grid-template-columns: 1fr; padding-top: 2.5rem; }
  .hero-copy h1 { font-size: 2.2rem; }
  .features { grid-template-columns: 1fr; }
  .hero-card { transform: none; }
}
</style>
