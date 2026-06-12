const projectGrid = document.getElementById('projectGrid');
const searchInput = document.getElementById('searchInput');
const themeToggle = document.getElementById('themeToggle');
let projectList = [];

// 1. Ambil data dari JSON (Fetch API)
async function loadData() {
    try {
        const res = await fetch('data.json');
        const data = await res.json();
        projectList = data.projects;
        render(projectList);
    } catch (err) {
        console.error("Gagal ambil data", err);
    }
}

// 2. Render ke layar
function render(items) {
    projectGrid.innerHTML = items.map(p => `
        <div class="card">
            <img src="${p.image}" alt="${p.title}">
            <div class="card-info">
                <h3>${p.title}</h3>
                <p style="color: var(--primary)">${p.category}</p>
                <p>${p.desc}</p>
            </div>
        </div>
    `).join('');
}

// 3. Fitur Search Bar
searchInput.addEventListener('input', (e) => {
    const val = e.target.value.toLowerCase();
    const filtered = projectList.filter(p => p.title.toLowerCase().includes(val));
    render(filtered);
});

// 4. Fitur Dark Mode
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.innerText = isDark ? '☀️' : '🌙';
});

// Cek tema saat load
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggle.innerText = '☀️';
}

loadData();