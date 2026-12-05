// Seluruh template halaman dan interaksi MathFinance berada di file ini.
const appContent = document.getElementById("appContent");
let comparisonChart = null;

function pageHeader(kicker, title, description) {
  return `<div class="eyebrow">${kicker}</div><h1>${title}</h1><p class="lead">${description}</p>`;
}

function renderDashboard() {
  appContent.innerHTML = `
    <section class="hero">
      <div>
        <div class="hero-label">MATHFINANCE LEARNING SPACE</div>
        <h1>Memahami bunga, membangun pemahaman finansial.</h1>
        <p>Pelajari bunga tunggal dan bunga majemuk melalui materi yang terstruktur, contoh soal, serta simulasi perhitungan yang bisa kamu coba sendiri.</p>
        <button class="btn btn-white" data-page="simple">Mulai belajar <span style="margin-left:9px">→</span></button>
      </div>
      <div class="hero-visual"><div class="coin">%</div></div>
    </section>

    <div class="section-head">
      <div><h2>Pilih materi pembelajaran</h2><p>Mulai dari konsep dasar, lalu coba simulasinya.</p></div>
    </div>
    <div class="grid-2">
      <article class="card topic-card">
        <div class="topic-icon">％</div>
        <h3>Bunga Tunggal</h3>
        <p>Pelajari perhitungan bunga berdasarkan modal awal dalam setiap periode.</p>
        <span class="text-link" data-page="simple">Pelajari materi <span>→</span></span>
      </article>
      <article class="card topic-card">
        <div class="topic-icon">↗</div>
        <h3>Bunga Majemuk</h3>
        <p>Pahami bunga berbunga dan bagaimana saldo berkembang dari periode ke periode.</p>
        <span class="text-link" data-page="compound">Pelajari materi <span>→</span></span>
      </article>
      <article class="card topic-card">
        <div class="topic-icon">◷</div>
        <h3>Anuitas</h3>
        <p>Pelajari pembayaran atau penerimaan uang dengan jumlah tetap secara berkala.</p>
        <span class="text-link" data-page="annuity">Pelajari materi <span>→</span></span>
      </article>
    </div>

    <div class="section-head"><div><h2>Alur belajar</h2><p>Ikuti tiga langkah sederhana untuk memahami materi.</p></div></div>
    <div class="grid-3">
      <div class="card info-card"><span class="info-number">01</span><div><h3>Pahami konsep</h3><p>Baca pengertian, rumus, dan keterangan setiap variabel.</p></div></div>
      <div class="card info-card"><span class="info-number">02</span><div><h3>Pelajari contoh</h3><p>Ikuti pembahasan soal secara bertahap.</p></div></div>
      <div class="card info-card"><span class="info-number">03</span><div><h3>Coba simulasi</h3><p>Masukkan angka sendiri dan amati hasil perhitungannya.</p></div></div>
    </div>
    <div class="callout"><strong>Catatan:</strong> Suku bunga dimasukkan per tahun dan waktu dalam tahun.</div>
  `;
}

function renderSimple() {
  appContent.innerHTML = `
    ${pageHeader("MATERI PEMBELAJARAN", "Bunga Tunggal", "Bunga tunggal adalah bunga yang dihitung berdasarkan modal awal. Besar bunga setiap periode tetap jika suku bunga dan modal tidak berubah.")}
    <div class="lesson-layout">
      <div class="lesson-stack">
        <section class="lesson-card">
          <h2>1. Pengertian bunga tunggal</h2>
          <p>Bunga tunggal merupakan bunga yang besarnya selalu dihitung dari modal awal. Artinya, bunga yang diperoleh pada setiap periode tidak ditambahkan ke modal untuk menghitung bunga periode berikutnya.</p>
          <div class="callout">Contoh kehidupan sehari-hari: seseorang menyimpan uang dengan ketentuan bunga tetap yang dihitung dari jumlah uang awal.</div>
        </section>
        <section class="lesson-card">
          <h2>2. Rumus bunga tunggal</h2>
          <div class="formula">B = M × i × t<small>Untuk mencari total bunga</small></div>
          <p>Rumus ini digunakan jika yang ditanyakan adalah besar bunga. Kalikan modal awal dengan suku bunga dan lama menabung.</p>
          <div class="formula">A = M + B<small>Untuk mencari jumlah uang akhir</small></div>
          <p>Setelah total bunga diketahui, tambahkan bunga tersebut ke modal awal untuk mendapatkan jumlah uang akhir.</p>
          <ul>
            <li><strong>B</strong> = total bunga</li><li><strong>M</strong> = modal awal</li>
            <li><strong>i</strong> = suku bunga per tahun dalam desimal</li><li><strong>t</strong> = waktu dalam tahun</li><li><strong>A</strong> = jumlah uang akhir</li>
          </ul>
          <div class="callout"><strong>Ingat konversi:</strong> Persen harus dibagi 100. Contoh 6% = 6 ÷ 100 = 0,06. Jika waktu sudah dalam tahun, langsung gunakan sebagai t. Jika waktu dalam bulan, ubah menjadi tahun dengan membagi 12.</div>
        </section>
        <section class="lesson-card">
          <h2>3. Contoh soal rumus total bunga (B)</h2>
          <p>Dina menabung Rp2.000.000 dengan bunga tunggal 6% per tahun selama 3 tahun. Berapa total bunga yang diperoleh?</p>
          <div class="example-box"><p><strong>Diketahui:</strong> M = Rp2.000.000, i = 6% = 0,06, t = 3 tahun.</p></div>
          <div class="step"><b>1</b><p>Tulis rumus: <strong>B = M × i × t</strong>.</p></div>
          <div class="step"><b>2</b><p>Masukkan nilai yang diketahui: B = 2.000.000 × 0,06 × 3.</p></div>
          <div class="step"><b>3</b><p>Hitung bertahap: 2.000.000 × 0,06 = 120.000, lalu 120.000 × 3 = <strong>Rp360.000</strong>.</p></div>
          <div class="callout"><strong>Jawaban:</strong> Total bunga Dina adalah Rp360.000.</div>
        </section>
        <section class="lesson-card">
          <h2>4. Contoh soal rumus jumlah akhir (A)</h2>
          <p>Berdasarkan tabungan Dina, modal awalnya Rp2.000.000 dan total bunganya Rp360.000. Berapa jumlah uang pada akhir periode?</p>
          <div class="example-box"><p><strong>Diketahui:</strong> M = Rp2.000.000 dan B = Rp360.000.</p></div>
          <div class="step"><b>1</b><p>Tulis rumus: <strong>A = M + B</strong>.</p></div>
          <div class="step"><b>2</b><p>Masukkan nilai: A = 2.000.000 + 360.000.</p></div>
          <div class="step"><b>3</b><p>Jumlahkan: A = <strong>Rp2.360.000</strong>.</p></div>
          <div class="callout"><strong>Jawaban:</strong> Jumlah uang Dina setelah 3 tahun adalah Rp2.360.000. Jadi, rumus A digunakan setelah nilai bunga B diketahui.</div>
        </section>
      </div>
      <aside class="card simulator">
        <div class="sim-header"><div><div class="eyebrow">COBA SENDIRI</div><h2>Simulasi bunga tunggal</h2></div><span class="sim-tag">LIVE</span></div>
        <div class="field"><label for="simplePrincipal">Modal awal (Rp)</label><input id="simplePrincipal" type="number" min="0" value="2000000"></div>
        <div class="field"><label for="simpleRate">Suku bunga per tahun (%)</label><input id="simpleRate" type="number" min="0" max="100" step="0.1" value="6"></div>
        <div class="field"><label for="simpleTime">Jangka waktu (tahun)</label><input id="simpleTime" type="number" min="0" step="1" value="3"></div>
        <button class="btn btn-primary" style="width:100%" id="calculateSimple">Hitung simulasi</button>
        <div class="result-panel" aria-live="polite">
          <div class="result-label">Jumlah uang akhir</div><div class="result-value" id="simpleTotal">Rp2.360.000</div>
          <div class="result-grid"><div><span>Total bunga</span><strong id="simpleInterest">Rp360.000</strong></div><div><span>Modal awal</span><strong id="simpleBase">Rp2.000.000</strong></div></div>
          <p class="result-note" id="simpleExplanation">Bunga dihitung dari modal awal pada setiap tahun.</p>
        </div>
      </aside>
    </div>
  `;
  document.getElementById("calculateSimple").addEventListener("click", updateSimple);
  ["simplePrincipal","simpleRate","simpleTime"].forEach(id => document.getElementById(id).addEventListener("input", updateSimple));
  updateSimple();
}

function updateSimple() {
  const P = readPositiveNumber("simplePrincipal");
  const rate = readPositiveNumber("simpleRate");
  const time = readPositiveNumber("simpleTime");
  const result = calculateSimpleInterest(P, rate / 100, time);
  document.getElementById("simpleTotal").textContent = formatRupiah(result.total);
  document.getElementById("simpleInterest").textContent = formatRupiah(result.interest);
  document.getElementById("simpleBase").textContent = formatRupiah(P);
  document.getElementById("simpleExplanation").textContent = `Bunga per tahun ${formatRupiah(P * rate / 100)} × ${time} tahun.`;
}

function renderCompound() {
  appContent.innerHTML = `
    ${pageHeader("MATERI PEMBELAJARAN", "Bunga Majemuk", "Bunga majemuk adalah bunga yang dihitung dari modal awal ditambah akumulasi bunga pada periode sebelumnya. Karena itu, jumlah bunga dapat meningkat dari periode ke periode.")}
    <div class="lesson-layout">
      <div class="lesson-stack">
        <section class="lesson-card">
          <h2>1. Pengertian bunga majemuk</h2>
          <p>Pada bunga majemuk, bunga yang diperoleh setiap periode ditambahkan ke saldo. Periode berikutnya, bunga dihitung dari saldo baru tersebut. Proses ini sering disebut bunga berbunga.</p>
          <div class="callout">Contoh kehidupan sehari-hari: saldo simpanan bertambah karena bunga periode sebelumnya ikut menjadi bagian dari saldo yang dihitung pada periode berikutnya.</div>
        </section>
        <section class="lesson-card">
          <h2>2. Rumus bunga majemuk</h2>
          <div class="formula">A = M × (1 + i/n)<sup>nt</sup><small>Untuk mencari jumlah uang akhir</small></div>
          <p>Gunakan rumus ini untuk mengetahui saldo akhir setelah bunga digabungkan ke modal setiap periode. Bagi suku bunga tahunan dengan n untuk mendapatkan bunga setiap periode. Pangkat nt menunjukkan jumlah seluruh periode penggabungan.</p>
          <div class="formula">B = A − M<small>Untuk mencari total bunga yang diperoleh</small></div>
          <p>Setelah jumlah akhir A ditemukan, kurangi dengan modal awal M. Hasilnya adalah total bunga selama menabung.</p>
          <ul>
            <li><strong>A</strong> = jumlah uang akhir</li><li><strong>M</strong> = modal awal</li>
            <li><strong>i</strong> = suku bunga per tahun dalam desimal</li><li><strong>t</strong> = waktu dalam tahun</li>
            <li><strong>n</strong> = frekuensi penggabungan bunga per tahun</li><li><strong>B</strong> = total bunga</li>
          </ul>
          <p><strong>Nilai n:</strong> 1 = tahunan, 2 = semesteran, 4 = kuartalan, dan 12 = bulanan.</p>
          <div class="callout"><strong>Contoh konversi:</strong> 8% = 0,08. Jika bunga digabungkan setiap 3 bulan, berarti kuartalan sehingga n = 4. Jika selama 2 tahun, jumlah periode adalah n × t = 4 × 2 = 8 periode.</div>
        </section>
        <section class="lesson-card">
          <h2>3. Contoh soal rumus jumlah akhir (A)</h2>
          <p>Rani menabung Rp1.500.000 dengan bunga majemuk 8% per tahun. Bunga digabungkan setiap 3 bulan selama 2 tahun. Berapa jumlah uang Rani pada akhir periode?</p>
          <div class="example-box"><p><strong>Diketahui:</strong> M = Rp1.500.000, i = 8% = 0,08, n = 4 (kuartalan), t = 2 tahun.</p></div>
          <div class="step"><b>1</b><p>Tulis rumus: <strong>A = M × (1 + i/n)<sup>nt</sup></strong>.</p></div>
          <div class="step"><b>2</b><p>Masukkan nilai: A = 1.500.000 × (1 + 0,08/4)<sup>4×2</sup>.</p></div>
          <div class="step"><b>3</b><p>Hitung bunga per periode: 0,08 ÷ 4 = 0,02. Jadi A = 1.500.000 × (1,02)<sup>8</sup>.</p></div>
          <div class="step"><b>4</b><p>Hitung pangkat: (1,02)<sup>8</sup> ≈ 1,171659. Maka A ≈ 1.500.000 × 1,171659 = <strong>Rp1.757.489</strong>.</p></div>
          <div class="callout"><strong>Jawaban:</strong> Jumlah uang Rani setelah 2 tahun sekitar Rp1.757.489. Pembulatan dilakukan ke rupiah terdekat.</div>
        </section>
        <section class="lesson-card">
          <h2>4. Contoh soal rumus total bunga (B)</h2>
          <p>Dari perhitungan sebelumnya, jumlah akhir tabungan Rani adalah Rp1.757.489 dan modal awalnya Rp1.500.000. Berapa total bunga yang diperoleh?</p>
          <div class="example-box"><p><strong>Diketahui:</strong> A = Rp1.757.489 dan M = Rp1.500.000.</p></div>
          <div class="step"><b>1</b><p>Tulis rumus: <strong>B = A − M</strong>.</p></div>
          <div class="step"><b>2</b><p>Masukkan nilai: B = 1.757.489 − 1.500.000.</p></div>
          <div class="step"><b>3</b><p>Kurangkan: B = <strong>Rp257.489</strong>.</p></div>
          <div class="callout"><strong>Jawaban:</strong> Total bunga yang diperoleh Rani sekitar Rp257.489. Rumus B digunakan untuk memisahkan keuntungan bunga dari jumlah akhir tabungan.</div>
        </section>
      </div>
      <aside class="card simulator">
        <div class="sim-header"><div><div class="eyebrow">COBA SENDIRI</div><h2>Simulasi bunga majemuk</h2></div><span class="sim-tag">LIVE</span></div>
        <div class="field"><label for="compoundPrincipal">Modal awal (Rp)</label><input id="compoundPrincipal" type="number" min="0" value="2000000"></div>
        <div class="field"><label for="compoundRate">Suku bunga per tahun (%)</label><input id="compoundRate" type="number" min="0" max="100" step="0.1" value="6"></div>
        <div class="field"><label for="compoundTime">Jangka waktu (tahun)</label><input id="compoundTime" type="number" min="0" step="0.5" value="3"></div>
        <div class="field"><label for="compoundFrequency">Frekuensi penggabungan bunga</label>
          <select id="compoundFrequency">
            <option value="1">Tahunan (1 kali/tahun)</option>
            <option value="2">Semesteran (2 kali/tahun)</option>
            <option value="4">Kuartalan (4 kali/tahun)</option>
            <option value="12">Bulanan (12 kali/tahun)</option>
          </select>
        </div>
        <button class="btn btn-primary" style="width:100%" id="calculateCompound">Hitung simulasi</button>
        <div class="result-panel" aria-live="polite">
          <div class="result-label">Jumlah uang akhir</div><div class="result-value" id="compoundTotal">Rp2.382.032</div>
          <div class="result-grid"><div><span>Total bunga</span><strong id="compoundInterest">Rp382.032</strong></div><div><span>Modal awal</span><strong id="compoundBase">Rp2.000.000</strong></div></div>
          <p class="result-note" id="compoundExplanation">Bunga ditambahkan ke saldo pada setiap akhir tahun.</p>
        </div>
        <div class="lesson-card" style="padding:14px;margin-top:14px">
          <h3>Perkembangan saldo</h3>
          <div class="table-wrap"><table><thead><tr><th>Tahun</th><th>Saldo</th></tr></thead><tbody id="compoundTable"></tbody></table></div>
        </div>
      </aside>
    </div>
  `;
  document.getElementById("calculateCompound").addEventListener("click", updateCompound);
  ["compoundPrincipal","compoundRate","compoundTime"].forEach(id => document.getElementById(id).addEventListener("input", updateCompound));
  document.getElementById("compoundFrequency").addEventListener("change", updateCompound);
  updateCompound();
}

function updateCompound() {
  const P = readPositiveNumber("compoundPrincipal");
  const rate = readPositiveNumber("compoundRate");
  const time = readPositiveNumber("compoundTime");
  const frequency = Number(document.getElementById("compoundFrequency").value);
  const result = calculateCompoundInterest(P, rate / 100, time, frequency);
  document.getElementById("compoundTotal").textContent = formatRupiah(result.total);
  document.getElementById("compoundInterest").textContent = formatRupiah(result.interest);
  document.getElementById("compoundBase").textContent = formatRupiah(P);
  const frequencyNames = {1:"tahunan", 2:"semesteran", 4:"kuartalan", 12:"bulanan"};
  document.getElementById("compoundExplanation").textContent = `Bunga digabungkan secara ${frequencyNames[frequency]} selama ${time} tahun.`;
  const tbody = document.getElementById("compoundTable");
  // Tabel menampilkan saldo pada akhir setiap tahun.
  const rows = Math.min(Math.ceil(time), 100);
  tbody.innerHTML = Array.from({length: rows + 1}, (_, year) => {
    const balance = P * Math.pow(1 + (rate / 100) / frequency, frequency * year);
    return `<tr><td>${year}</td><td>${formatRupiah(balance)}</td></tr>`;
  }).join("");
}

function renderCompare() {
  appContent.innerHTML = `
    ${pageHeader("LIHAT PERBEDAANNYA", "Perbandingan Bunga", "Gunakan nilai yang sama untuk kedua metode, lalu amati bagaimana jumlah uang berkembang dari tahun ke tahun.")}
    <section class="card" style="margin-top:22px">
      <h2>Atur simulasi perbandingan</h2>
      <div class="grid-3" style="margin-top:17px">
        <div class="field"><label for="comparePrincipal">Modal awal (Rp)</label><input id="comparePrincipal" type="number" min="0" value="1000000"></div>
        <div class="field"><label for="compareRate">Bunga per tahun (%)</label><input id="compareRate" type="number" min="0" max="100" step="0.1" value="10"></div>
        <div class="field"><label for="compareTime">Lama menabung (tahun)</label><input id="compareTime" type="number" min="0" max="100" step="0.5" value="5"></div>
        <div class="field"><label for="compareFrequency">Frekuensi bunga majemuk</label>
          <select id="compareFrequency">
            <option value="1">Tahunan</option><option value="2">Semesteran</option>
            <option value="4">Kuartalan</option><option value="12">Bulanan</option>
          </select>
        </div>
      </div>
      <button class="btn btn-primary" id="updateCompare">Perbarui perbandingan</button>
    </section>
    <div class="grid-2" style="margin-top:17px">
      <section class="card"><div class="eyebrow">HASIL BUNGA TUNGGAL</div><h2 id="compareSimpleTotal">Rp1.500.000</h2><p class="lead">Bunga dihitung dari modal awal.</p></section>
      <section class="card"><div class="eyebrow">HASIL BUNGA MAJEMUK</div><h2 id="compareCompoundTotal">Rp1.610.510</h2><p class="lead">Bunga dihitung dari saldo setiap periode.</p></section>
    </div>
    <section class="card" style="margin-top:17px">
      <div class="section-head" style="margin-top:0"><div><h2>Grafik pertumbuhan saldo</h2><p>Perbandingan saldo setiap tahun; frekuensi bunga majemuk mengikuti pilihan di atas.</p></div></div>
      <div class="chart-wrap"><canvas id="comparisonChart" aria-label="Grafik perbandingan bunga tunggal dan bunga majemuk"></canvas></div>
    </section>
    <section class="card" style="margin-top:17px">
      <h2>Tabel perbandingan</h2>
      <div class="table-wrap" style="margin-top:12px"><table><thead><tr><th>Tahun</th><th>Bunga tunggal</th><th>Bunga majemuk</th><th>Selisih</th></tr></thead><tbody id="compareRows"></tbody></table></div>
    </section>
    <div class="callout"><strong>Kesimpulan:</strong> Pada bunga tunggal, kenaikan bunga per tahun tetap. Pada bunga majemuk, bunga periode sebelumnya ikut dihitung sehingga pertumbuhan saldo dapat semakin besar.</div>
  `;
  document.getElementById("updateCompare").addEventListener("click", updateCompare);
  ["comparePrincipal","compareRate","compareTime"].forEach(id => document.getElementById(id).addEventListener("input", updateCompare));
  document.getElementById("compareFrequency").addEventListener("change", updateCompare);
  updateCompare();
}

function updateCompare() {
  const P = readPositiveNumber("comparePrincipal");
  const rate = readPositiveNumber("compareRate") / 100;
  const time = Math.min(100, readPositiveNumber("compareTime"));
  const frequency = Number(document.getElementById("compareFrequency").value);
  const simple = calculateSimpleInterest(P, rate, time);
  const compound = calculateCompoundInterest(P, rate, time, frequency);
  document.getElementById("compareSimpleTotal").textContent = formatRupiah(simple.total);
  document.getElementById("compareCompoundTotal").textContent = formatRupiah(compound.total);

  const labels = [];
  const simpleData = [];
  const compoundData = [];
  const rows = [];
  for (let year = 0; year <= time; year++) {
    const s = P * (1 + rate * year);
    const c = P * Math.pow(1 + rate / frequency, frequency * year);
    labels.push(`Tahun ${year}`);
    simpleData.push(Math.round(s));
    compoundData.push(Math.round(c));
    rows.push(`<tr><td>${year}</td><td>${formatRupiah(s)}</td><td>${formatRupiah(c)}</td><td>${formatRupiah(c-s)}</td></tr>`);
  }
  document.getElementById("compareRows").innerHTML = rows.join("");
  const canvas = document.getElementById("comparisonChart");
  if (comparisonChart) comparisonChart.destroy();
  comparisonChart = new Chart(canvas, {
    type: "line",
    data: {
      labels,
      datasets: [
        { label: "Bunga tunggal", data: simpleData, borderColor: "#2563eb", backgroundColor: "#2563eb18", tension: .25, fill: false },
        { label: "Bunga majemuk", data: compoundData, borderColor: "#0f9f78", backgroundColor: "#0f9f7818", tension: .25, fill: false }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: "bottom", labels: { usePointStyle: true, boxWidth: 7, font: { family: "Inter", size: 10 } } } },
      scales: {
        y: { ticks: { callback: value => new Intl.NumberFormat("id-ID", { notation: "compact" }).format(value) }, grid: { color: "#edf1f6" } },
        x: { grid: { display: false } }
      }
    }
  });
}


function renderAnnuity() {
  appContent.innerHTML = `
    ${pageHeader("MATERI PEMBELAJARAN", "Anuitas", "Anuitas adalah pembayaran atau penerimaan uang yang jumlahnya sama dan dilakukan secara berkala dalam jangka waktu tertentu.")}
    <div class="lesson-layout">
      <div class="lesson-stack">
        <section class="lesson-card">
          <h2>1. Pengertian dan ilustrasi anuitas</h2>
          <p>Anuitas adalah pembayaran atau penerimaan uang dengan jumlah yang sama pada setiap periode, misalnya setiap bulan atau setiap tahun. Contohnya adalah setoran tabungan rutin, cicilan pinjaman, atau investasi berkala.</p>
          <p>Pada <strong>anuitas biasa</strong>, pembayaran dilakukan pada akhir setiap periode. Pada <strong>anuitas jatuh di muka</strong>, pembayaran dilakukan pada awal setiap periode.</p>
          <div class="callout"><strong>Ilustrasi:</strong> Jika seseorang menabung Rp500.000 setiap akhir bulan, maka Rp500.000 tersebut merupakan besar anuitas (A) untuk setiap periode.</div>
        </section>

        <section class="lesson-card">
          <h2>2. Notasi dan keterangan</h2>
          <ul>
            <li><strong>A</strong> = besar anuitas atau pembayaran/penerimaan setiap periode</li>
            <li><strong>P</strong> = nilai sekarang (present value)</li>
            <li><strong>F</strong> = nilai masa depan (future value)</li>
            <li><strong>i</strong> = suku bunga per periode dalam bentuk desimal</li>
            <li><strong>n</strong> = banyaknya periode pembayaran</li>
          </ul>
          <div class="callout"><strong>Penting:</strong> Satuan suku bunga dan periode harus sama. Jika bunga 1% per bulan, maka i = 0,01 per bulan dan jumlah periode dihitung dalam bulan. Jika bunga 8% per tahun selama 5 tahun, maka i = 0,08 dan n = 5.</div>
        </section>

        <section class="lesson-card">
          <h2>3. Rumus nilai sekarang anuitas (P)</h2>
          <div class="formula">P = A × [1 − (1 + i)<sup>−n</sup>] ÷ i<small>Untuk mencari nilai sekarang dari anuitas biasa</small></div>
          <p>Rumus ini digunakan untuk mengetahui nilai saat ini dari serangkaian pembayaran tetap yang dilakukan pada akhir setiap periode.</p>
          <p><strong>Cara memahami rumus:</strong> Hitung (1 + i) pangkat −n, kurangi hasilnya dari 1, lalu bagi dengan i. Terakhir, kalikan dengan A.</p>
          <h3>Contoh soal 1</h3>
          <p>Setiap akhir bulan, Rina menabung sebesar Rp500.000 selama 2 tahun di bank dengan bunga 1% per bulan. Berapakah nilai sekarang dari tabungan tersebut?</p>
          <div class="example-box"><p><strong>Diketahui:</strong></p><ul><li>A = Rp500.000</li><li>i = 1% = 0,01 per bulan</li><li>n = 2 × 12 = 24 periode</li></ul><p><strong>Ditanya:</strong> P = ...?</p></div>
          <div class="step"><b>1</b><p>Tulis rumus: <strong>P = A × [1 − (1 + i)<sup>−n</sup>] ÷ i</strong>.</p></div>
          <div class="step"><b>2</b><p>Masukkan nilai yang diketahui: P = 500.000 × [1 − (1 + 0,01)<sup>−24</sup>] ÷ 0,01.</p></div>
          <div class="step"><b>3</b><p>Hitung bagian pangkat: (1,01)<sup>−24</sup> ≈ 0,787566.</p></div>
          <div class="step"><b>4</b><p>Kurangi dan bagi: [1 − 0,787566] ÷ 0,01 ≈ 21,2434.</p></div>
          <div class="step"><b>5</b><p>Kalikan dengan anuitas: P ≈ 500.000 × 21,2434 = <strong>Rp10.621.694</strong>.</p></div>
          <div class="callout"><strong>Kesimpulan:</strong> Nilai sekarang dari rangkaian tabungan tersebut sekitar Rp10.621.694. Hasil dibulatkan ke rupiah terdekat.</div>
        </section>

        <section class="lesson-card">
          <h2>4. Rumus nilai masa depan anuitas (F)</h2>
          <div class="formula">F = A × [(1 + i)<sup>n</sup> − 1] ÷ i<small>Untuk mencari nilai masa depan dari anuitas biasa</small></div>
          <p>Rumus ini digunakan untuk mengetahui jumlah uang yang terkumpul pada akhir periode terakhir dari pembayaran tetap yang dilakukan setiap akhir periode.</p>
          <p><strong>Cara memahami rumus:</strong> Hitung (1 + i) pangkat n, kurangi 1, bagi hasilnya dengan i, kemudian kalikan dengan A.</p>
          <h3>Contoh soal 2</h3>
          <p>Setiap akhir tahun, Dika menyetor Rp3.000.000 ke rekening investasi dengan bunga 8% per tahun. Berapa nilai masa depan investasinya setelah 5 tahun?</p>
          <div class="example-box"><p><strong>Diketahui:</strong></p><ul><li>A = Rp3.000.000</li><li>i = 8% = 0,08 per tahun</li><li>n = 5 periode</li></ul><p><strong>Ditanya:</strong> F = ...?</p></div>
          <div class="step"><b>1</b><p>Tulis rumus: <strong>F = A × [(1 + i)<sup>n</sup> − 1] ÷ i</strong>.</p></div>
          <div class="step"><b>2</b><p>Masukkan nilai: F = 3.000.000 × [(1 + 0,08)<sup>5</sup> − 1] ÷ 0,08.</p></div>
          <div class="step"><b>3</b><p>Hitung pangkat: (1,08)<sup>5</sup> = 1,469328.</p></div>
          <div class="step"><b>4</b><p>Kurangi dan bagi: (1,469328 − 1) ÷ 0,08 = 5,8666.</p></div>
          <div class="step"><b>5</b><p>Kalikan dengan anuitas: F = 3.000.000 × 5,8666 = <strong>Rp17.599.803</strong>.</p></div>
          <div class="callout"><strong>Kesimpulan:</strong> Nilai masa depan investasi Dika setelah 5 tahun sekitar Rp17.599.803.</div>
        </section>

        <section class="lesson-card">
          <h2>5. Anuitas jatuh di muka</h2>
          <p>Jika pembayaran dilakukan pada <strong>awal periode</strong>, setiap pembayaran memperoleh waktu berbunga satu periode lebih lama dibandingkan anuitas biasa.</p>
          <div class="formula">P<sub>ad</sub> = P × (1 + i)<small>Nilai sekarang anuitas jatuh di muka</small></div>
          <div class="formula">F<sub>ad</sub> = F × (1 + i)<small>Nilai masa depan anuitas jatuh di muka</small></div>
          <p><strong>Langkah menyelesaikan:</strong> Hitung terlebih dahulu P atau F menggunakan rumus anuitas biasa. Setelah itu, kalikan hasilnya dengan (1 + i).</p>
          <div class="example-box"><p><strong>Contoh singkat:</strong> Jika nilai masa depan anuitas biasa adalah Rp10.000.000 dan bunga per periode 2%, maka nilai masa depan anuitas jatuh di muka adalah:</p><p>F<sub>ad</sub> = 10.000.000 × (1 + 0,02) = <strong>Rp10.200.000</strong>.</p></div>
        </section>

        <section class="lesson-card">
          <h2>6. Simulasi perhitungan anuitas</h2>
          <p>Pilih jenis perhitungan, lalu masukkan nilai anuitas, bunga per periode, dan jumlah periode.</p>
          <div class="grid-2">
            <div class="field"><label for="annuityType">Jenis perhitungan</label><select id="annuityType"><option value="present">Nilai sekarang (P)</option><option value="future">Nilai masa depan (F)</option></select></div>
            <div class="field"><label for="annuityAmount">Anuitas setiap periode (Rp)</label><input id="annuityAmount" type="number" min="1" value="500000"></div>
            <div class="field"><label for="annuityRate">Bunga per periode (%)</label><input id="annuityRate" type="number" min="0.01" step="0.01" value="1"></div>
            <div class="field"><label for="annuityPeriods">Jumlah periode (n)</label><input id="annuityPeriods" type="number" min="1" step="1" value="24"></div>
          </div>
          <button class="btn btn-primary" id="calculateAnnuity">Hitung anuitas</button>
          <div class="callout" id="annuityResult" aria-live="polite">Hasil perhitungan akan muncul di sini.</div>
        </section>
      </div>
      <aside class="lesson-aside">
        <section class="card"><div class="eyebrow">RINGKASAN RUMUS</div><h3>Nilai sekarang</h3><p><strong>P = A × [1 − (1 + i)<sup>−n</sup>] ÷ i</strong></p><h3>Nilai masa depan</h3><p><strong>F = A × [(1 + i)<sup>n</sup> − 1] ÷ i</strong></p><h3>Anuitas jatuh di muka</h3><p><strong>P<sub>ad</sub> = P(1+i)</strong><br><strong>F<sub>ad</sub> = F(1+i)</strong></p></section>
        <section class="card"><div class="eyebrow">TIPS BELAJAR</div><p class="lead">Pastikan bunga dan periode memakai satuan waktu yang sama. Ubah persen menjadi desimal sebelum memasukkan angka ke rumus.</p></section>
      </aside>
    </div>
  `;
  document.getElementById("calculateAnnuity").addEventListener("click", calculateAnnuity);
  ["annuityAmount","annuityRate","annuityPeriods","annuityType"].forEach(id => {
    document.getElementById(id).addEventListener("input", calculateAnnuity);
    document.getElementById(id).addEventListener("change", calculateAnnuity);
  });
  calculateAnnuity();
}

function calculateAnnuity() {
  const A = Number(document.getElementById("annuityAmount").value);
  const i = Number(document.getElementById("annuityRate").value) / 100;
  const n = Number(document.getElementById("annuityPeriods").value);
  const type = document.getElementById("annuityType").value;
  const result = document.getElementById("annuityResult");
  if (!(A > 0) || !(i > 0) || !(n > 0) || !Number.isInteger(n)) {
    result.textContent = "Masukkan anuitas, bunga, dan jumlah periode yang valid (lebih dari 0; jumlah periode bilangan bulat).";
    return;
  }
  const value = type === "present"
    ? A * (1 - Math.pow(1 + i, -n)) / i
    : A * (Math.pow(1 + i, n) - 1) / i;
  result.innerHTML = `<strong>Hasil ${type === "present" ? "nilai sekarang (P)" : "nilai masa depan (F)"}:</strong><br>${formatRupiah(value)}<br><small>Perhitungan menggunakan bunga ${i * 100}% per periode selama ${n} periode.</small>`;
}

function renderAbout() {
  appContent.innerHTML = `
    ${pageHeader("TENTANG APLIKASI", "Belajar matematika finansial dengan lebih mudah.", "MathFinance merupakan media pembelajaran digital yang dirancang untuk membantu siswa memahami bunga tunggal, bunga majemuk, dan anuitas.")}
    <div class="about-grid" style="margin-top:23px">
      <section class="card"><div class="topic-icon">◎</div><h2>Tujuan pembelajaran</h2><p class="lead">Membantu siswa memahami pengertian, rumus, dan penerapan bunga tunggal serta bunga majemuk dalam kehidupan sehari-hari.</p></section>
      <section class="card"><div class="topic-icon">⌘</div><h2>Fitur pembelajaran</h2><p class="lead">Materi bunga tunggal, bunga majemuk, dan anuitas; dilengkapi rumus, contoh soal, pembahasan langkah demi langkah, serta simulasi perhitungan interaktif.</p></section>
    </div>
    <section class="card" style="margin-top:16px"><h2>Teknologi yang digunakan</h2><p class="lead">HTML untuk struktur halaman, CSS untuk tampilan, JavaScript untuk proses perhitungan, dan Chart.js untuk visualisasi grafik.</p></section>
  `;
}

// Memilih template halaman sesuai menu yang dibuka.
window.renderPage = function(page) {
  const renderers = {
    dashboard: renderDashboard,
    simple: renderSimple,
    compound: renderCompound,
    annuity: renderAnnuity,
    compare: renderCompare,
    about: renderAbout
  };
  (renderers[page] || renderDashboard)();
};

// Saat pertama kali website dibuka, tampilkan Dashboard.
document.addEventListener("DOMContentLoaded", () => renderDashboard());
