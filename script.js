// ... (Kode sebelumnya tetap, tambah/revisi ini)

// Array tips harian (25+)
const dailyTips = [
    "Minum air putih 8 gelas sehari untuk detox tubuh.",
    "Tambah olahraga ringan seperti jalan kaki 30 menit.",
    "Pilih karbohidrat kompleks seperti nasi merah.",
    "Konsumsi tempe sebagai sumber protein nabati.",
    "Hindari gula rafinasi untuk kontrol insulin.",
    "Tidur 7-8 jam malam untuk hormon seimbang.",
    "Makan sayur hijau setiap hari.",
    "Kurangi kafein jika haid tidak teratur.",
    "Lakukan yoga untuk kurangi stres PCOS.",
    "Pantau berat badan mingguan.",
    "Tambah ikan omega-3 seperti salmon.",
    "Jangan skip sarapan.",
    "Gunakan minyak zaitun untuk memasak.",
    "Baca label makanan rendah GI.",
    "Olahraga aerobik 3x seminggu.",
    "Konsumsi buah tropis seperti pepaya.",
    "Hindari makanan olahan.",
    "Latih pernapasan dalam untuk relaksasi.",
    "Tambah kacang-kacangan ke diet.",
    "Konsultasi dokter jika gejala memburuk.",
    "Fokus nutrisi anti-inflamasi.",
    "Jaga pola makan teratur.",
    "Tambah vitamin D dari sinar matahari.",
    "Kurangi garam untuk kesehatan jantung.",
    "Rayakan kemajuan kecil Anda!"
];

// Load tips harian random berdasarkan tanggal
function loadDailyTip() {
    const today = new Date().toDateString();
    const savedTip = localStorage.getItem('dailyTip');
    if (savedTip && JSON.parse(savedTip).date === today) {
        document.getElementById('daily-tip').textContent = JSON.parse(savedTip).tip;
    } else {
        const randomTip = dailyTips[Math.floor(Math.random() * dailyTips.length)];
        document.getElementById('daily-tip').textContent = randomTip;
        localStorage.setItem('dailyTip', JSON.stringify({ tip: randomTip, date: today }));
    }
}

// Sound efek sederhana (Web Audio API)
function playSound(type) {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    oscillator.frequency.setValueAtTime(type === 'correct' ? 800 : 400, audioContext.currentTime);
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.2);
}

// Upgrade generateDiet dengan visual
function generateDiet() {
    // ... (Kode sebelumnya, tambah visual)
    const bmiFill = document.getElementById('bmi-fill');
    bmiFill.style.width = `${Math.min(bmi / 40 * 100, 100)}%`; // Progress bar BMI
    // Tambah chart kalori
    const ctx = document.getElementById('diet-chart').getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Karbo', 'Protein', 'Lemak'],
            datasets: [{ data: [50, 30, 20], backgroundColor: ['#4CAF50', '#81C784', '#FF69B4'] }]
        }
    });
    // Animasi hasil
    document.getElementById('rekomendasi').classList.add('slide-in');
}

// Quiz diperluas (10 pertanyaan, kategori)
const quizData = [
    // ... (Tambah 5 lagi, dengan kategori)
    { category: 'Gejala', question: "Apa gejala umum PCOS?", options: ["Haid teratur", "Jerawat & haid tidak teratur", "Sakit kepala"], correct: 1, feedback: "Benar! Gejala PCOS sering jerawat dan siklus haid tidak teratur." },
    // Tambah 9 lagi...
];

// Game diperluas (15 ronde, level Expert)
const gameData = [
    // ... (Tambah 5 lagi, dengan poin bonus)
    { question: "Pilih minuman sehat? 🥤", options: ["Soda", "Teh hijau", "Kopi manis"], correct: 1, points: 15, tip: "Teh hijau antioksidan tinggi." },
    // Tambah 14 lagi...
];

// Video koleksi (kategori terpisah)
const videoCategories = {
    Motivasi: [{ id: 'VIDEO_ID_MOTIVASI', title: 'Motivasi Wanita Kuat', desc: 'Inspirasi untuk wanita dengan PCOS.' }],
    Olahraga: [{ id: 'VIDEO_ID_YOGA', title: 'Yoga untuk PCOS', desc: 'Senam yoga ringan 10 menit.' }],
    Gizi: [{ id: 'VIDEO_ID_GIZI', title: 'Makanan Sehat Harian', desc: 'Panduan nutrisi seimbang.' }],
    EdukasiPCOS: [{ id: 'VIDEO_ID_EDUKASI', title: 'Apa itu PCOS?', desc: 'Penjelasan medis sederhana.' }]
};

// Load video berdasarkan kategori di edukasi.html
function loadVideos(category) {
    const container = document.getElementById('video-container');
    container.innerHTML = videoCategories[category].map(v => `
        <div class="video-card">
            <iframe src="https://www.youtube.com/embed/${v.id}" allowfullscreen></iframe>
            <h4>${v.title}</h4>
            <p>${v.desc}</p>
        </div>
    `).join('');
}

// Resep diperluas (50+)
const resepData = [
    // ... (Tambah array 50 resep, contoh: { kategori: 'Sarapan', nama: 'Smoothie Pepaya', bahan: '...', cara: '...', kalori: 200 })
    // Gunakan loop di resep.html untuk generate
];

// Di resep.html, tambah filter kategori dan generate resep
function filterResep(category) {
    const filtered = resepData.filter(r => r.kategori === category);
    // Generate HTML
}