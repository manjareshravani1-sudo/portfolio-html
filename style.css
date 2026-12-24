:root {
  --bg-page: #f8f5fc;
  --surface: #ffffff;
  --surface-soft: #fcfaff;
  --primary: #4b2e83;
  --primary-dark: #2c2238;
  --accent-soft: #ede7f6;
  --border: #d8c8f0;
  --text-main: #2c2238;
  --text-muted: #5a4f69;
  --gold: #d4af37;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 0;
  font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: var(--bg-page);
  color: var(--text-main);
  line-height: 1.65;
}

/* Header & Navigation */
header {
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  color: #ffffff;
  text-align: center;
  padding: 36px 20px;
}

header h1 {
  margin: 0 0 8px;
  font-size: 2.1rem;
  letter-spacing: -0.02em;
}

header p {
  margin: 0;
  color: #efe7ff;
  font-size: 1.05rem;
}

nav {
  background-color: #351f5e;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  padding: 12px 16px;
  position: sticky;
  top: 0;
  z-index: 10;
}

nav a {
  color: #f3e5f5;
  text-decoration: none;
  font-weight: 600;
  padding: 8px 14px;
  border-radius: 6px;
  transition: background-color 0.25s ease, color 0.25s ease, transform 0.2s ease;
}

nav a:hover,
nav a:focus-visible {
  background-color: var(--accent-soft);
  color: var(--primary-dark);
  transform: translateY(-1px);
}


main {
  max-width: 980px;
  margin: 28px auto;
  padding: 0 18px;
}

section {
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: 0 6px 18px rgba(75, 46, 131, 0.08);
}

section h2 {
  margin: 0 0 16px;
  color: var(--primary);
  border-bottom: 2px solid var(--accent-soft);
  padding-bottom: 8px;
}


.about-container {
  display: flex;
  align-items: center;
  gap: 22px;
  flex-wrap: wrap;
}

.profile-img {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid var(--gold);
  flex-shrink: 0;
}


ul.skills-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

ul.skills-list li {
  background-color: var(--accent-soft);
  color: var(--primary);
  padding: 8px 16px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.95rem;
}


.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

article.card {
  background-color: var(--surface-soft);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 16px;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

article.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 22px rgba(75, 46, 131, 0.14);
}

article.card img {
  width: 100%;
  height: 160px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 12px;
}

article.card h3 {
  margin: 0 0 6px;
  color: var(--primary-dark);
}

article.card p {
  margin: 0;
  color: var(--text-muted);
}


form label {
  display: block;
  margin-top: 12px;
  font-weight: 600;
}

form input,
form textarea {
  width: 100%;
  margin-top: 6px;
  padding: 11px 12px;
  border: 1px solid #c5b3e6;
  border-radius: 8px;
  font-family: inherit;
  font-size: 1rem;
}

form input:focus,
form textarea:focus {
  outline: 2px solid var(--primary);
  border-color: var(--primary);
}

form button {
  margin-top: 16px;
  background-color: var(--primary);
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 11px 24px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.25s ease, transform 0.2s ease;
}

form button:hover,
form button:focus-visible {
  background-color: var(--primary-dark);
  transform: translateY(-1px);
}


footer {
  background-color: var(--primary-dark);
  color: #f3e5f5;
  text-align: center;
  padding: 18px;
  margin-top: 32px;
}


@media (max-width: 700px) {
  header h1 {
    font-size: 1.65rem;
  }

  .about-container {
    flex-direction: column;
    text-align: center;
  }

  .projects-grid {
    grid-template-columns: 1fr;
  }

  nav a {
    padding: 6px 10px;
    font-size: 0.92rem;
  }
}