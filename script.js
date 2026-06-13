    // ===== INIT =====
    window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
        checkLogin();
        initReveal();
        initSimulator();
        loadSavedPromises();
    }, 1400);
    });

    // ===== LOGIN =====
    function checkLogin() {
    const name = localStorage.getItem('jkd_user');
    if (!name) {
        document.getElementById('loginModal').classList.remove('hidden');
        document.getElementById('loginName').addEventListener('keypress', e => { if(e.key==='Enter') doLogin(); });
    } else {
        showUser(name);
    }
    }
    function doLogin() {
    const name = document.getElementById('loginName').value.trim();
    const role = document.getElementById('loginRole').value.trim();
    if (!name) { document.getElementById('loginName').focus(); return; }
    localStorage.setItem('jkd_user', name);
    localStorage.setItem('jkd_role', role || 'Warga Digital');
    document.getElementById('loginModal').classList.add('hidden');
    showUser(name);
    showNotif('🎉', `Selamat datang, ${name}!`, 'Semoga perjalanan ini bermakna');
    }
    function showUser(name) {
    const ud = document.getElementById('user-display');
    ud.style.display = 'flex';
    document.getElementById('userNameNav').textContent = name.split(' ')[0];
    document.getElementById('userAvatarNav').textContent = name[0].toUpperCase();
    }

    // ===== MOBILE NAV =====
    function toggleMobileNav() {
    document.getElementById('mobileNav').classList.toggle('open');
    }
    function closeMobileNav() {
    document.getElementById('mobileNav').classList.remove('open');
    }

    // ===== SCROLL REVEAL =====
    function initReveal() {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver((entries) => {
        entries.forEach((e, i) => {
        if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add('visible'), i * 60);
        }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => obs.observe(el));
    }

    // ===== PROGRESS BAR =====
    window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    const pct = (scrollTop / docHeight) * 100;
    document.getElementById('progressBar').style.width = pct + '%';

    // Active nav link
    const sections = ['home','fenomena','moral','media','kesimpulan'];
    sections.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const link = document.querySelector(`nav a[href="#${id}"]`);
        if (link) link.classList.toggle('active', rect.top <= 100 && rect.bottom > 100);
    });
    });

    // ===== PHENO TOGGLE =====
    function togglePheno(card) {
    const wasExpanded = card.classList.contains('expanded');
    document.querySelectorAll('.pheno-card').forEach(c => c.classList.remove('expanded'));
    if (!wasExpanded) card.classList.add('expanded');
    }

    // ===== COMPASS =====
    const compassData = {
    center: {
        title: '🧭 Kompas Moral Digital',
        body: 'Di era digital, kita membutuhkan kompas nilai yang kuat. Pancasila Sila ke-5 memberikan arah: bahwa setiap tindakan digital kita harus berpijak pada keadilan, empati, dan tanggung jawab sosial. Sentuh setiap titik untuk menjelajahi nilai-nilai kunci ini.'
    },
    kejujuran: {
        title: '💡 Kejujuran Digital',
        body: 'Kejujuran dalam era digital berarti tidak menyebarkan informasi palsu, tidak memanipulasi citra diri secara berlebihan, dan berani mengakui keterbatasan. Dalam Pancasila, kejujuran adalah fondasi kepercayaan sosial yang menopang keadilan bersama. Tanpa kejujuran, keadilan menjadi ilusi.'
    },
    kepedulian: {
        title: '❤️ Kepedulian Sosial',
        body: 'Kepedulian digital bukan sekadar like atau share. Ia adalah perhatian aktif terhadap realita sosial di sekitar kita, kemampuan merasakan penderitaan orang lain meski hanya melalui layar, dan keberanian bertindak nyata ketika melihat ketidakadilan. Ini adalah inti dari Sila ke-5 Pancasila.'
    },
    kesetaraan: {
        title: '⚖️ Kesetaraan Martabat',
        body: 'Setiap manusia memiliki martabat yang setara, terlepas dari follower, aset, atau status digitalnya. Kesetaraan dalam Pancasila menuntut kita memperlakukan semua orang dengan hormat yang sama — baik yang kaya maupun yang miskin, yang viral maupun yang tidak dikenal.'
    },
    tanggung: {
        title: '🤝 Tanggung Jawab Sosial',
        body: 'Di era digital, tanggung jawab sosial berarti menyadari bahwa setiap konten yang kita buat, setiap komentar yang kita tulis, setiap berita yang kita sebarkan — semuanya memiliki konsekuensi nyata bagi orang lain. Tidak semua konsekuensi itu hukum, tetapi semuanya adalah moral.'
    },
    gotong: {
        title: '🌏 Gotong Royong Digital',
        body: 'Gotong royong di era digital berwujud berbagi pengetahuan, saling mendukung komunitas, menggunakan platform untuk memberdayakan yang lemah, dan menciptakan ekosistem digital yang inklusif. Inilah wujud modern dari nilai gotong royong yang menjadi identitas bangsa Indonesia.'
    }
    };
    function compassActivate(key) {
    const d = compassData[key];
    const detail = document.getElementById('compassDetail');
    detail.innerHTML = `<h3>${d.title}</h3><p style="font-size:0.92rem;">${d.body}</p>`;
    detail.style.borderColor = 'var(--gold)';
    setTimeout(() => { detail.style.borderColor = 'var(--glass-border)'; }, 1500);
    }

    // ===== SIMULATOR =====
    const scenarios = [
    {
        situation: 'Kamu melihat tetangga virtualmu sedang kesulitan ekonomi berat di media sosial, namun feed-mu dipenuhi konten kemewahan yang kamu nikmati setiap hari.',
        choices: [
        { text: 'Langsung DM untuk bertanya apa yang bisa dibantu, meskipun kamu tidak begitu mengenalnya.', scores: { empati: 95, keadilan: 90, dampak: 85 }, label: '✅ Tindakan Paling Bermoral' },
        { text: 'Share postingannya dengan caption motivasi agar lebih banyak yang membantu.', scores: { empati: 75, keadilan: 70, dampak: 60 }, label: '🟡 Cukup Baik, Ada Langkah Lebih Baik' },
        { text: 'Double tap like sambil terus scroll menikmati konten kemewahan.', scores: { empati: 20, keadilan: 15, dampak: 10 }, label: '🔴 Perlu Refleksi Mendalam' },
        { text: 'Unfollow karena konten sedihnya mengganggu mood-mu.', scores: { empati: 0, keadilan: 5, dampak: 0 }, label: '🔴 Tindakan yang Sangat Perlu Dikoreksi' }
        ],
        suggestion: 'Sila ke-5 mengajarkan kita bahwa keadilan sosial dimulai dari kepedulian aktif. Bertanya dan menawarkan bantuan nyata, meski kecil, jauh lebih bermakna dari sekadar engagement digital.'
    },
    {
        situation: 'Kamu memiliki platform media sosial yang cukup besar. Ada informasi sensitif tentang seseorang dari kalangan kurang mampu yang berpotensi viral — bisa meningkatkan follower-mu drastis.',
        choices: [
        { text: 'Menolak memposting dan menjaga privasi orang tersebut.', scores: { empati: 90, keadilan: 95, dampak: 90 }, label: '✅ Pilihan Bermartabat' },
        { text: 'Memposting tapi dengan sensor identitas, hanya untuk "awareness".', scores: { empati: 50, keadilan: 45, dampak: 40 }, label: '🟡 Niat Baik, Tetap Perlu Hati-Hati' },
        { text: 'Memposting seutuhnya karena "publik berhak tahu".', scores: { empati: 10, keadilan: 5, dampak: 5 }, label: '🔴 Mengeksploitasi Kerentanan Orang Lain' },
        { text: 'Mendapat izin dulu dari yang bersangkutan sebelum memposting.', scores: { empati: 95, keadilan: 95, dampak: 85 }, label: '✅ Tindakan Paling Etis & Bermoral' }
        ],
        suggestion: 'Setiap orang berhak atas martabat dan privasinya, apapun kondisi ekonominya. Ketenaran digital tidak pernah membenarkan eksploitasi kerentanan orang lain.'
    },
    {
        situation: 'Di grup diskusi digital, seseorang dari latar belakang ekonomi berbeda menyampaikan pendapat yang berbeda denganmu. Beberapa anggota grup mulai mengejek cara berbicaranya.',
        choices: [
        { text: 'Dengan tenang membela orang tersebut dan mengajak diskusi yang lebih sehat.', scores: { empati: 95, keadilan: 90, dampak: 88 }, label: '✅ Berani untuk Keadilan' },
        { text: 'Diam tapi tidak ikut mengejek — hanya menonton situasi.', scores: { empati: 40, keadilan: 30, dampak: 25 }, label: '🟡 Bystander Effect yang Perlu Dievaluasi' },
        { text: 'Ikut tertawa karena tidak mau dianggap berbeda dari kelompok.', scores: { empati: 5, keadilan: 5, dampak: 5 }, label: '🔴 Konformitas yang Merugikan Orang Lain' },
        { text: 'Keluar dari grup karena tidak mau terlibat konflik.', scores: { empati: 35, keadilan: 20, dampak: 15 }, label: '🟡 Aman, Tapi Bukan Solusi Terbaik' }
        ],
        suggestion: 'Diam saat menyaksikan ketidakadilan adalah bentuk persetujuan. Berani bersuara untuk kebenaran, meski dalam skala kecil, adalah wujud nyata Sila ke-5 Pancasila.'
    },
    {
        situation: 'Kamu tahu bahwa influencer yang kamu ikuti mempromosikan gaya hidup mewah yang tidak realistis kepada jutaan pengikut muda yang rentan terpengaruh.',
        choices: [
        { text: 'Menulis komentar kritis yang konstruktif tentang dampak sosial kontennya.', scores: { empati: 80, keadilan: 85, dampak: 80 }, label: '✅ Menggunakan Suara untuk Kebaikan' },
        { text: 'Melaporkan konten yang berpotensi menyesatkan ke platform.', scores: { empati: 75, keadilan: 90, dampak: 85 }, label: '✅ Memanfaatkan Sistem untuk Keadilan' },
        { text: 'Menikmati kontennya tanpa berpikir dampak sosialnya.', scores: { empati: 25, keadilan: 20, dampak: 15 }, label: '🔴 Konsumsi Tanpa Kesadaran' },
        { text: 'Unfollow dan lanjutkan hidup tanpa berbuat apa pun.', scores: { empati: 45, keadilan: 35, dampak: 30 }, label: '🟡 Menjaga Diri, Tapi Tidak Mencegah Dampak Lebih Luas' }
        ],
        suggestion: 'Konsumen media yang bertanggung jawab tidak hanya melindungi dirinya sendiri, tetapi juga menggunakan kemampuannya untuk menciptakan lingkungan digital yang lebih sehat bagi semua.'
    }
    ];

    let currentScenario = 0;
    let totalEmpati = 0, totalKeadilan = 0, totalDampak = 0, answered = 0;

    function initSimulator() {
    renderScenario();
    }
    function renderScenario() {
    const s = scenarios[currentScenario];
    const content = document.getElementById('simContent');
    const result = document.getElementById('simResult');
    result.classList.remove('show');
    // update progress dots
    const dots = document.querySelectorAll('.sim-prog-dot');
    dots.forEach((d, i) => {
        d.classList.remove('active','done');
        if (i < currentScenario) d.classList.add('done');
        if (i === currentScenario) d.classList.add('active');
    });
    content.innerHTML = `
        <div class="sim-situation">
        <h3>Skenario ${currentScenario + 1} dari ${scenarios.length}</h3>
        <p>${s.situation}</p>
        </div>
        <div class="sim-choices">
        ${s.choices.map((c, i) => `
            <button class="sim-choice" onclick="selectChoice(this, ${i})">
            <span class="sim-choice-num">${['A','B','C','D'][i]}</span>
            ${c.text}
            </button>
        `).join('')}
        </div>
    `;
    }
    function selectChoice(btn, choiceIdx) {
    const s = scenarios[currentScenario];
    const choice = s.choices[choiceIdx];
    // Highlight selected
    document.querySelectorAll('.sim-choice').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    // Show result after short delay
    setTimeout(() => showSimResult(choice, s), 500);
    }
    function showSimResult(choice, scenario) {
    document.getElementById('simContent').style.display = 'none';
    const result = document.getElementById('simResult');
    result.classList.add('show');
    const e = choice.scores.empati, j = choice.scores.keadilan, d = choice.scores.dampak;
    totalEmpati += e; totalKeadilan += j; totalDampak += d; answered++;
    document.getElementById('scoreEmpathy').textContent = e;
    document.getElementById('scoreJustice').textContent = j;
    document.getElementById('scoreImpact').textContent = d;
    const total = Math.round((e + j + d) / 3);
    const totalEl = document.getElementById('totalScore');
    totalEl.textContent = total + '/100';
    totalEl.className = 'moral-score-total';
    let emoji, titleText, desc;
    if (total >= 80) {
        totalEl.classList.add('high');
        emoji = '🌟'; titleText = 'Pilihan Bermartabat Tinggi';
        desc = `"${choice.label}" — Tindakan Anda mencerminkan nilai Pancasila yang kuat.`;
    } else if (total >= 50) {
        totalEl.classList.add('mid');
        emoji = '⚡'; titleText = 'Pilihan Dapat Ditingkatkan';
        desc = `"${choice.label}" — Ada ruang untuk tindakan yang lebih bermoral.`;
    } else {
        totalEl.classList.add('low');
        emoji = '💡'; titleText = 'Saatnya Berefleksi';
        desc = `"${choice.label}" — Tindakan ini memerlukan refleksi nilai yang lebih mendalam.`;
    }
    document.getElementById('resultEmoji').textContent = emoji;
    document.getElementById('resultTitle').textContent = titleText;
    document.getElementById('resultDesc').textContent = desc;
    document.getElementById('totalLabel').textContent = 'Moral Impact Score';
    document.getElementById('resultSuggestion').innerHTML = `<strong style="color:var(--gold)">📌 Pesan Pancasila:</strong><br>${scenario.suggestion}`;
    const isLast = currentScenario >= scenarios.length - 1;
    document.getElementById('btnNextSim').textContent = isLast ? '🎯 Lihat Hasil Akhir' : 'Skenario Berikutnya →';
    document.getElementById('btnNextSim').onclick = isLast ? showFinalResult : nextScenario;
    }
    function nextScenario() {
    currentScenario++;
    if (currentScenario >= scenarios.length) { showFinalResult(); return; }
    document.getElementById('simContent').style.display = 'block';
    renderScenario();
    }
    function showFinalResult() {
    const avgE = Math.round(totalEmpati / answered);
    const avgJ = Math.round(totalKeadilan / answered);
    const avgD = Math.round(totalDampak / answered);
    const avg = Math.round((avgE + avgJ + avgD) / 3);
    let grade, msg;
    if (avg >= 80) { grade = '🏆 Warga Digital Pancasilais'; msg = 'Luar biasa! Anda telah menunjukkan pemahaman dan penerapan nilai Pancasila yang sangat baik dalam kehidupan digital. Teruslah menjadi teladan keadilan sosial!'; }
    else if (avg >= 60) { grade = '🌱 Sedang Bertumbuh'; msg = 'Anda berada di jalur yang benar! Terus asah kepekaan sosial dan nilai moral Pancasila dalam setiap pilihan digital Anda.'; }
    else { grade = '💡 Mulai Berefleksi'; msg = 'Ini adalah awal yang baik untuk berefleksi. Nilai Pancasila ada untuk membimbing kita — tidak ada kata terlambat untuk bertumbuh.'; }
    document.getElementById('simContent').style.display = 'none';
    const result = document.getElementById('simResult');
    result.innerHTML = `
        <div style="font-size:3rem;margin-bottom:1rem;">${grade.split(' ')[0]}</div>
        <h3 style="margin-bottom:0.5rem;">Hasil Akhir Simulator</h3>
        <div style="font-size:1rem;color:var(--text-muted);margin-bottom:1.5rem;">${grade.replace(/^[^\s]+\s/,'')}</div>
        <div class="scores-row">
        <div class="score-badge"><div class="score-ring empathy">${avgE}</div><div class="score-label">Empati</div></div>
        <div class="score-badge"><div class="score-ring justice">${avgJ}</div><div class="score-label">Keadilan</div></div>
        <div class="score-badge"><div class="score-ring impact">${avgD}</div><div class="score-label">Dampak</div></div>
        </div>
        <div class="moral-score-total ${avg>=80?'high':avg>=60?'mid':'low'}">${avg}/100</div>
        <div style="font-size:0.88rem;color:var(--text-muted);margin-bottom:1.5rem;">Rata-rata Moral Impact Score</div>
        <div style="background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.2);border-radius:12px;padding:1.25rem;font-size:0.9rem;margin-bottom:1.5rem;">${msg}</div>
        <button class="btn-cta btn-cta-outline" onclick="resetSim()">🔄 Coba Lagi dari Awal</button>
    `;
    result.classList.add('show');
    }
    function resetSim() {
    currentScenario = 0; totalEmpati = 0; totalKeadilan = 0; totalDampak = 0; answered = 0;
    document.getElementById('simResult').classList.remove('show');
    document.getElementById('simResult').innerHTML = `
        <div style="font-size:2.5rem;margin-bottom:0.75rem;" id="resultEmoji">🌟</div>
        <h3 id="resultTitle" style="margin-bottom:0.5rem;">Analisis Moral Impact</h3>
        <p id="resultDesc" style="font-size:0.9rem;margin-bottom:1.5rem;"></p>
        <div class="scores-row">
        <div class="score-badge"><div class="score-ring empathy" id="scoreEmpathy">-</div><div class="score-label">Empati</div></div>
        <div class="score-badge"><div class="score-ring justice" id="scoreJustice">-</div><div class="score-label">Keadilan</div></div>
        <div class="score-badge"><div class="score-ring impact" id="scoreImpact">-</div><div class="score-label">Dampak</div></div>
        </div>
        <div class="moral-score-total" id="totalScore">-</div>
        <div id="totalLabel" style="font-size:0.9rem;color:var(--text-muted);margin-bottom:1.5rem;"></div>
        <div style="background:rgba(201,168,76,0.08);border:1px solid rgba(201,168,76,0.2);border-radius:12px;padding:1rem;font-size:0.88rem;text-align:left;" id="resultSuggestion"></div>
        <div class="sim-nav" style="margin-top:1.5rem;">
        <button class="btn-cta btn-cta-primary" onclick="nextScenario()" id="btnNextSim">Skenario Berikutnya →</button>
        <button class="btn-cta btn-cta-outline" onclick="resetSim()">Ulang Simulator</button>
        </div>
    `;
    document.getElementById('simContent').style.display = 'block';
    initSimulator();
    }

    // ===== AI MORAL ADVISOR =====
    const aiDatabase = [
    {
        keywords: ['pamer','flexing','mewah','luxury','kaya','mahal','koleksi','brand','show off'],
        verdict: 'partial',
        label: '⚠️ Perlu Dipertimbangkan Ulang',
        detail: 'Keinginan berbagi kesenangan adalah hal manusiawi, namun pamer kekayaan berlebihan di era digital dapat memperlebar kesenjangan sosial dan memperlemah empati kolektif.',
        saran: '💡 Saran: Bagikan pencapaian dengan rasa syukur, bukan superioritas. Gunakan platform untuk menginspirasi, bukan untuk mempertegas kesenjangan. Pertimbangkan dampak kontenmu terhadap orang-orang yang sedang berjuang.'
    },
    {
        keywords: ['bantu','peduli','donasi','berbagi','tolong','gotong','empati','sukarela','volunteer'],
        verdict: 'align',
        label: '✅ Sangat Sesuai Nilai Pancasila',
        detail: 'Tindakan ini mencerminkan nilai gotong royong dan kepedulian sosial yang menjadi inti Sila ke-5 Pancasila. Empati yang diwujudkan dalam tindakan nyata adalah fondasi keadilan sosial.',
        saran: '🌟 Apresiasi: Teruslah menumbuhkan semangat kepedulian ini. Ajak orang-orang di sekitarmu untuk melakukan hal yang sama. Perubahan sosial dimulai dari satu tindakan nyata.'
    },
    {
        keywords: ['hoaks','bohong','fitnah','hasut','hujat','benci','bully','ejek','hina','cibir'],
        verdict: 'misalign',
        label: '❌ Bertentangan Dengan Nilai Pancasila',
        detail: 'Tindakan ini bertentangan langsung dengan nilai-nilai Pancasila, terutama Sila ke-2 (Kemanusiaan) dan Sila ke-5 (Keadilan). Menyebarkan kebencian merusak tatanan sosial dan menghancurkan kepercayaan masyarakat.',
        saran: '🛑 Peringatan: Berhenti dan refleksikan dampak jangka panjang tindakan ini. Setiap konten yang melukai orang lain meninggalkan luka yang nyata — bahkan tanpa ada sanksi hukumnya. Pilih untuk menjadi bagian dari solusi, bukan masalah.'
    },
    {
        keywords: ['diam','acuh','abaikan','tidak peduli','skip','scroll','cuek','bodo amat','masa bodo'],
        verdict: 'partial',
        label: '⚠️ Bystander Effect — Perlu Refleksi',
        detail: 'Sikap acuh dan diam ketika menyaksikan ketidakadilan adalah bentuk persetujuan tidak langsung. Dalam Pancasila, tanggung jawab sosial bukan hanya soal apa yang kita lakukan, tapi juga apa yang tidak kita lakukan.',
        saran: '💡 Tantangan: Cobalah untuk tidak hanya menjadi penonton. Satu langkah kecil — bertanya, berbagi, atau sekadar mengakui keberadaan mereka — bisa membuat perbedaan besar bagi orang yang membutuhkan.'
    },
    {
        keywords: ['jujur','transparan','integritas','benar','adil','melapor','korupsi','lapor'],
        verdict: 'align',
        label: '✅ Selaras Dengan Nilai Keadilan',
        detail: 'Kejujuran dan integritas adalah fondasi dari keadilan sosial. Berani berkata jujur, termasuk melaporkan ketidakberesan, adalah tindakan yang menjaga kepercayaan dan keadilan dalam masyarakat.',
        saran: '🌟 Apresiasi: Keberanian untuk jujur di era post-truth adalah nilai yang langka dan sangat berharga. Teruskan dan jadilah teladan integritas digital di komunitas Anda.'
    },
    {
        keywords: ['blokir','unfriend','unfollow','hapus','block','mute semua'],
        verdict: 'partial',
        label: '⚠️ Tergantung Konteks dan Niat',
        detail: 'Mengelola lingkungan digital untuk kesehatan mental adalah hak yang valid. Namun jika dilakukan untuk menghindari perspektif berbeda atau menutup diri dari realita sosial, ini bisa memperkuat echo chamber yang melemahkan pemahaman sosial.',
        saran: '💡 Pertimbangan: Bedakan antara menjaga kesehatan mental (sehat) dan menghindari tantangan moral (perlu dievaluasi). Kehadiran perspektif berbeda justru memperkaya pemahaman kita tentang keadilan sosial.'
    }
    ];

    function runAiAdvisor() {
    const input = document.getElementById('aiInput').value.trim().toLowerCase();
    if (!input) return;
    let found = null;
    for (const db of aiDatabase) {
        if (db.keywords.some(k => input.includes(k))) { found = db; break; }
    }
    if (!found) {
        found = {
        verdict: 'partial',
        label: '🤔 Membutuhkan Konteks Lebih',
        detail: 'Tindakan atau situasi yang Anda gambarkan memiliki potensi dampak moral yang perlu dinilai lebih dalam. Setiap tindakan memiliki dimensi etika yang bergantung pada niat, konteks, dan dampaknya terhadap orang lain.',
        saran: '💡 Panduan Umum: Tanyakan pada diri sendiri — "Apakah tindakan ini memajukan keadilan, atau justru memperlebarnya? Apakah ia memanusiakan atau merendahkan? Apakah ia mempererat atau memisahkan kita?" Jawaban jujur atas pertanyaan ini adalah kompas moral terbaik.'
        };
    }
    const resp = document.getElementById('aiResponse');
    document.getElementById('aiVerdict').className = `ai-verdict ${found.verdict}`;
    document.getElementById('aiVerdict').textContent = found.label;
    document.getElementById('aiDetail').textContent = found.detail;
    document.getElementById('aiSaran').innerHTML = `<strong>Saran AI Advisor:</strong><br>${found.saran}`;
    resp.classList.add('show');
    }
    document.addEventListener('DOMContentLoaded', () => {
    const aiIn = document.getElementById('aiInput');
    if (aiIn) aiIn.addEventListener('keypress', e => { if(e.key==='Enter') runAiAdvisor(); });
    });

    // ===== PROMISE =====
    function savePromise() {
    const text = document.getElementById('promiseInput').value.trim();
    if (!text) { showNotif('⚠️','Isi dulu janjimu','Tuliskan komitmenmu terlebih dahulu'); return; }
    const user = localStorage.getItem('jkd_user') || 'Anonim';
    const promises = JSON.parse(localStorage.getItem('jkd_promises') || '[]');
    promises.push({ user, text, date: new Date().toLocaleDateString('id-ID') });
    localStorage.setItem('jkd_promises', JSON.stringify(promises));
    document.getElementById('promiseInput').value = '';
    loadSavedPromises();
    showNotif('🌟','Janji tersimpan!','Komitmenmu adalah langkah nyata menuju keadilan sosial');
    }
    function loadSavedPromises() {
    const promises = JSON.parse(localStorage.getItem('jkd_promises') || '[]');
    const box = document.getElementById('savedPromisesBox');
    const list = document.getElementById('savedPromisesList');
    if (promises.length === 0) { box.classList.remove('show'); return; }
    box.classList.add('show');
    list.innerHTML = promises.map(p => `
        <div class="promise-saved-item">
        <span class="promise-who">🌟 ${p.user}</span>
        <span>Saya berkomitmen ${p.text} <span style="color:var(--text-muted);font-size:0.78rem;">(${p.date})</span></span>
        </div>
    `).join('');
    }

    // ===== NOTIFICATION =====
    function showNotif(icon, title, sub) {
    const n = document.getElementById('globalNotif');
    document.getElementById('notifIcon').textContent = icon;
    document.getElementById('notifTitle').textContent = title;
    document.getElementById('notifSub').textContent = sub;
    n.classList.add('show');
    setTimeout(() => n.classList.remove('show'), 3500);
    }