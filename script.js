// script.js - GitHub Random Repository Finder

// Populate language dropdown (already static options in HTML). If you wish to add more languages, edit HTML.

const languageSelect = document.getElementById('language-select');
const fetchBtn = document.getElementById('fetch-btn');
const refreshBtn = document.getElementById('refresh-btn');
const statusEl = document.getElementById('status');
const repoCard = document.getElementById('repo-card');
const repoNameEl = document.getElementById('repo-name');
const repoDescEl = document.getElementById('repo-description');
const repoStarsEl = document.getElementById('repo-stars');
const repoForksEl = document.getElementById('repo-forks');
const repoIssuesEl = document.getElementById('repo-issues');
const repoLinkEl = document.getElementById('repo-link');

/** Show a temporary status message.
 * @param {string} msg - Message text (HTML allowed).
 * @param {boolean} isError - If true, apply error style.
 */
function setStatus(msg, isError = false) {
  statusEl.innerHTML = msg;
  statusEl.className = 'status';
  if (isError) statusEl.classList.add('error');
  statusEl.classList.remove('hidden');
}

function hideStatus() {
  statusEl.classList.add('hidden');
}

function showLoading() {
  setStatus('<div class="spinner"></div> Loading...');
}

function hideLoading() {
  hideStatus();
}

function renderRepo(repo) {
  repoNameEl.textContent = repo.full_name;
  repoDescEl.textContent = repo.description || 'No description';
  repoStarsEl.textContent = repo.stargazers_count;
  repoForksEl.textContent = repo.forks_count;
  repoIssuesEl.textContent = repo.open_issues_count;
  repoLinkEl.href = repo.html_url;
  repoLinkEl.textContent = 'View on GitHub';
  repoCard.classList.remove('hidden');
  refreshBtn.classList.remove('hidden');
}

function clearRepo() {
  repoCard.classList.add('hidden');
  refreshBtn.classList.add('hidden');
}

async function fetchRandomRepo() {
  const lang = languageSelect.value;
  if (!lang) {
    setStatus('Please select a programming language.', true);
    return;
  }
  showLoading();
  clearRepo();
  try {
    const query = `language:${encodeURIComponent(lang)}`;
    const url = `https://api.github.com/search/repositories?q=${query}&sort=stars&order=desc&per_page=100`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }
    const data = await response.json();
    if (!data.items || data.items.length === 0) {
      setStatus('No repositories found for the selected language.', true);
      return;
    }
    // Pick a random repository from the list
    const randomRepo = data.items[Math.floor(Math.random() * data.items.length)];
    renderRepo(randomRepo);
  } catch (err) {
    console.error(err);
    setStatus(`Error: ${err.message}`, true);
  } finally {
    hideLoading();
  }
}

fetchBtn.addEventListener('click', fetchRandomRepo);
refreshBtn.addEventListener('click', fetchRandomRepo);

// Initial UI state
hideStatus();
clearRepo();
