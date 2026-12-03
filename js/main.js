const defaultWorks = [
  {
    id: 1,
    title: "Rona — Identitas Visual Lokal",
    category: "Desain Grafis",
    creator: "Nadia Putri",
    creatorRole: "Brand Designer",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=85",
    likes: 248,
    views: "2.1k",
    tools: "Adobe Illustrator, Photoshop",
    date: "12 November 2025",
    description: "Eksplorasi identitas visual yang terinspirasi dari ragam warna dan bentuk kerajinan Nusantara.",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: 2,
    title: "Nusa — Travel App Experience",
    category: "UI/UX Design",
    creator: "Rizky Mahendra",
    creatorRole: "UI/UX Designer",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=85",
    likes: 192,
    views: "1.8k",
    tools: "Figma, FigJam",
    date: "08 November 2025",
    description: "Konsep aplikasi perjalanan yang membantu pengguna menemukan destinasi lokal dengan pengalaman ringkas.",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: 3,
    title: "Hari yang Cerah",
    category: "Ilustrasi",
    creator: "Alya Safitri",
    creatorRole: "Illustrator",
    avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=150&h=150&q=85",
    likes: 326,
    views: "3.4k",
    tools: "Procreate, iPad",
    date: "06 November 2025",
    description: "Ilustrasi editorial tentang hal-hal kecil yang membuat hari terasa menyenangkan.",
    image: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=1400&q=85",
  },
];

// Reset data jika pengguna melakukan refresh browser
if (window.performance && window.performance.navigation.type === 1) {
  sessionStorage.removeItem("kreasia_session_works");
}

function getWorks() {
  const sessionData = sessionStorage.getItem("kreasia_session_works");
  if (!sessionData) {
    sessionStorage.setItem("kreasia_session_works", JSON.stringify(defaultWorks));
    return defaultWorks;
  }
  return JSON.parse(sessionData);
}

function getUser() {
  const user = localStorage.getItem("kreasia_user");
  return user ? JSON.parse(user) : null;
}

function showNotification(message) {
  const toast = document.createElement("div");
  toast.className = "custom-toast";
  toast.innerHTML = `<i class="bi bi-check-circle-fill me-2"></i> ${message}`;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("hide");
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}

function updateNavbarAuth() {
  const user = getUser();
  const authContainer = document.querySelector(".navbar .d-flex");

  if (user && authContainer) {
    authContainer.innerHTML = `
      <div class="dropdown">
        <button class="btn btn-soft dropdown-toggle d-flex align-items-center gap-2" data-bs-toggle="dropdown">
          <i class="bi bi-person-circle fs-5" style="color:var(--lime)"></i>
          <span>${user.name}</span>
        </button>
        <ul class="dropdown-menu dropdown-menu-end dropdown-menu-dark">
          <li><span class="dropdown-item-text small muted">${user.email}</span></li>
          <li><hr class="dropdown-divider"></li>
          <li><button class="dropdown-item text-danger" id="logoutBtn">Keluar</button></li>
        </ul>
      </div>
    `;

    document.getElementById("logoutBtn")?.addEventListener("click", () => {
      localStorage.removeItem("kreasia_user");
      window.location.reload();
    });
  }
}

function initGalleryPage() {
  const galleryGrid = document.querySelector("#galleryGrid");
  if (!galleryGrid) return;

  const works = getWorks();
  const searchInput = document.querySelector(".search-wrap input");
  const filterBtns = document.querySelectorAll(".filter-btn");

  let activeCategory = "Semua";
  let searchTerm = "";

  function render() {
    const filtered = works.filter((w) => {
      const matchCategory = activeCategory === "Semua" || w.category === activeCategory;
      const matchSearch = w.title.toLowerCase().includes(searchTerm.toLowerCase()) || w.creator.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCategory && matchSearch;
    });

    galleryGrid.innerHTML = filtered
      .map(
        (w) => `
      <div class="col-12 col-md-6 col-lg-4">
        <a href="detail.html?id=${w.id}" class="art-card">
          <div class="art-photo">
            <img src="${w.image}" alt="${w.title}">
            <span class="category-chip">${w.category}</span>
          </div>
          <div class="art-body">
            <h3 class="art-title mb-3">${w.title}</h3>
            <div class="d-flex justify-content-between align-items-center">
              <span class="small muted">${w.creator}</span>
              <span class="meta"><i class="bi bi-heart me-1"></i>${w.likes}</span>
            </div>
          </div>
        </a>
      </div>
    `,
      )
      .join("");
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.innerText.trim();
      render();
    });
  });

  searchInput?.addEventListener("input", (e) => {
    searchTerm = e.target.value.trim();
    render();
  });

  render();
}

function initDetailPage() {
  const detailContainer = document.getElementById("detailContainer");
  if (!detailContainer) return;

  const urlParams = new URLSearchParams(window.location.search);
  const workId = Number(urlParams.get("id")) || 1;

  const works = getWorks();
  const work = works.find((w) => w.id === workId) || works[0];

  detailContainer.innerHTML = `
    <div class="col-lg-8">
      <img src="${work.image}" alt="${work.title}" class="detail-photo-img mb-4">
      <div class="eyebrow mb-2">${work.category}</div>
      <h1 class="h2 fw-bold mb-3">${work.title}</h1>
      <p class="muted fs-5 mb-4">${work.description || "Karya kreatif terbaik dalam galeri KREASIA."}</p>
    </div>
    <div class="col-lg-4">
      <div class="card p-4 mb-4" style="background:var(--panel); border:1px solid var(--line); border-radius:18px;">
        <h5 class="fw-bold mb-3">Informasi Karya</h5>
        <div class="mb-3">
          <div class="small muted">Desainer / Kreator</div>
          <strong>${work.creator}</strong> (${work.creatorRole || "Kreator"})
        </div>
        <div class="mb-3">
          <div class="small muted">Tools Digunakan</div>
          <strong>${work.tools || "Adobe Suite, Figma"}</strong>
        </div>
        <div class="mb-3">
          <div class="small muted">Dipublikasikan</div>
          <strong>${work.date || "Baru saja"}</strong>
        </div>
        <div class="d-flex justify-content-between align-items-center pt-3 border-top" style="border-color:var(--line)!important">
          <span class="text-danger fw-bold"><i class="bi bi-heart-fill me-1"></i> ${work.likes} Apresiasi</span>
          <a href="mailto:halo@kreasia.id?subject=Kolaborasi: ${encodeURIComponent(work.title)}" class="btn btn-lime"><i class="bi bi-envelope me-1"></i> Kontak</a>
        </div>
      </div>
    </div>
  `;
}

function initCreatorPage() {
  const followBtns = document.querySelectorAll(".btn-follow");
  followBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".creator-card");
      const followerEl = card.querySelector(".follower-count");
      let baseCount = parseInt(followerEl.dataset.base || "2400");
      const isFollowing = btn.classList.contains("following");

      if (isFollowing) {
        btn.classList.remove("following", "btn-soft");
        btn.classList.add("btn-lime");
        btn.innerHTML = "Ikuti";
        followerEl.innerText = `${(baseCount / 1000).toFixed(1)}k pengikut`;
        showNotification("Batal mengikuti kreator");
      } else {
        btn.classList.add("following", "btn-soft");
        btn.classList.remove("btn-lime");
        btn.innerHTML = '<i class="bi bi-check2 me-1"></i>Mengikuti';
        followerEl.innerText = `${(baseCount + 1).toLocaleString("id-ID")} pengikut`;
        showNotification("Berhasil mengikuti kreator!");
      }
    });
  });
}

function initUploadPage() {
  const uploadForm = document.getElementById("uploadForm");
  const dropzone = document.getElementById("dropzone");
  const fileInput = document.getElementById("imageFile");
  let uploadedImageUrl = "";

  if (!uploadForm) return;

  dropzone?.addEventListener("click", () => fileInput.click());

  fileInput?.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        uploadedImageUrl = event.target.result;
        dropzone.innerHTML = `<img src="${uploadedImageUrl}" class="preview" alt="Preview"><p class="small muted mt-2 mb-0">Klik untuk mengganti gambar</p>`;
      };
      reader.readAsDataURL(file);
    }
  });

  uploadForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = getUser();
    const title = document.getElementById("workTitle").value;
    const category = document.getElementById("workCategory").value;
    const description = document.getElementById("workDescription").value;
    const tools = document.getElementById("workTools").value;

    if (!uploadedImageUrl) {
      showNotification("Silakan pilih gambar terlebih dahulu!");
      return;
    }

    const newWork = {
      id: Date.now(),
      title,
      category,
      description,
      tools: tools || "Tidak dicantumkan",
      date: "Baru saja",
      creator: user ? user.name : "Kreator Baru",
      creatorRole: "Anggota Komunitas",
      likes: 0,
      image: uploadedImageUrl,
    };

    const currentWorks = getWorks();
    currentWorks.unshift(newWork);
    sessionStorage.setItem("kreasia_session_works", JSON.stringify(currentWorks));

    showNotification("Karya berhasil dipublikasikan!");
    setTimeout(() => {
      window.location.href = "galeri.html";
    }, 1200);
  });
}

function initAuthPage() {
  const loginForm = document.getElementById("loginForm");

  loginForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = loginForm.querySelector("input[placeholder*='nama']").value;
    const emailInput = loginForm.querySelector("input[type='email']").value;

    const name = nameInput.trim() || emailInput.split("@")[0];
    localStorage.setItem("kreasia_user", JSON.stringify({ name, email: emailInput }));

    showNotification(`Selamat datang kembali, ${name}!`);
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1200);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateNavbarAuth();
  initGalleryPage();
  initDetailPage();
  initCreatorPage();
  initUploadPage();
  initAuthPage();
});
