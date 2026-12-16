// Tarif denda keterlambatan per hari (Rp20.000)
const LATE_FEE_PER_DAY = 20000;

// Data Fallback jika dibuka langsung tanpa server lokal (file://)
const defaultEquipment = [
    {
        id: "LAB-01",
        name: "Spektrofotometer UV-Vis",
        category: "Instrumen Analitik",
        icon: "activity",
        totalStock: 3,
        availableStock: 2,
        shortDesc: "Analisis absorbansi dan konsentrasi larutan pada panjang gelombang 190–1100 nm.",
        specs: [
            "Rentang Panjang Gelombang: 190 – 1100 nm",
            "Bandwidth Spektral: 1.8 nm",
            "Sumber Cahaya: Lampu Deuterium & Tungsten Halogen",
            "Kelengkapan: 4 Kuvet Kuarsa & Kabel Daya"
        ]
    },
    {
        id: "LAB-02",
        name: "Mikroskop Binokuler Olympus CX23",
        category: "Alat Ukur & Optik",
        icon: "microscope",
        totalStock: 8,
        availableStock: 6,
        shortDesc: "Pengamatan preparat mikroorganisme dan sel dengan pencahayaan LED presisi.",
        specs: [
            "Lensa Objektif: 4x, 10x, 40x, 100x (Oil Immersion)",
            "Lensa Okuler: 10x Widefield (FN 20)",
            "Pencahayaan: LED 0.5W dengan pengatur intensitas",
            "Meja Preparat: Mechanical Stage vernier"
        ]
    },
    {
        id: "LAB-03",
        name: "Neraca Analitik Digital (0.1 mg)",
        category: "Alat Ukur & Optik",
        icon: "scale",
        totalStock: 5,
        availableStock: 5,
        shortDesc: "Penimbangan bahan kimia pro-analisis presisi tinggi 4 desimal.",
        specs: [
            "Kapasitas Maksimal: 220 gram",
            "Ketelitian (Readability): 0.0001 g (0.1 mg)",
            "Kalibrasi: Internal Calibration otomatis",
            "Pelindung: Draft Shield kaca 3 pintu geser"
        ]
    },
    {
        id: "LAB-04",
        name: "Magnetic Stirrer Hotplate",
        category: "Preparasi & Pemanas",
        icon: "flame",
        totalStock: 6,
        availableStock: 4,
        shortDesc: "Pengadukan dan pemanasan larutan homogen secara simultan hingga 340°C.",
        specs: [
            "Suhu Maksimal Plat: 340°C",
            "Kecepatan Putar: 100 – 1500 rpm",
            "Material Plat: Ceramic Coated Stainless Steel",
            "Aksesori: 2 Magnetic Stir Bar PTFE & Tiang Sensor"
        ]
    },
    {
        id: "LAB-05",
        name: "pH Meter Benchtop Digital",
        category: "Instrumen Analitik",
        icon: "droplets",
        totalStock: 4,
        availableStock: 0,
        shortDesc: "Pengukuran derajat keasaman (pH), mV, dan suhu dengan kompensasi otomatis.",
        specs: [
            "Rentang pH: -2.00 hingga 16.00 pH",
            "Akurasi: ±0.01 pH",
            "Kalibrasi: 3 titik (Buffer pH 4.01, 7.00, 10.01)",
            "Elektroda: Elektroda kaca kombinasi + probe ATC"
        ]
    },
    {
        id: "LAB-06",
        name: "Digital Oscilloscope 100MHz",
        category: "Elektronika & Komputasi",
        icon: "cpu",
        totalStock: 4,
        availableStock: 3,
        shortDesc: "Analisis sinyal gelombang elektronik 2-channel dengan layar LCD berwarna.",
        specs: [
            "Bandwidth: 100 MHz, 2 Channel",
            "Real-Time Sample Rate: 1 GSa/s",
            "Layar: 7-inch TFT LCD (800x480)",
            "Kelengkapan: 2 Probe Oscilloscope & Kabel USB"
        ]
    },
    {
        id: "LAB-07",
        name: "Autoclave Sterilizer 24 Liter",
        category: "Mikrobiologi & Sterilisasi",
        icon: "shield-check",
        totalStock: 2,
        availableStock: 2,
        shortDesc: "Sterilisasi alat gelas dan media mikrobiologi menggunakan uap bertekanan tinggi.",
        specs: [
            "Kapasitas Chamber: 24 Liter (Stainless Steel 304)",
            "Suhu Kerja: 121°C – 134°C",
            "Tekanan Maksimal: 0.22 MPa",
            "Keamanan: Katup pengaman tekanan otomatis"
        ]
    },
    {
        id: "LAB-08",
        name: "Centrifuge Digital 4000 RPM",
        category: "Preparasi & Pemanas",
        icon: "refresh-cw",
        totalStock: 4,
        availableStock: 3,
        shortDesc: "Pemisahan endapan dan supernatan sampel cair menggunakan gaya sentrifugal.",
        specs: [
            "Kecepatan Maksimal: 4000 rpm (RCF 2200 x g)",
            "Kapasitas Rotor: 8 tabung x 15 mL",
            "Timer Digital: 1 – 99 menit",
            "Fitur Keamanan: Auto-stop saat tutup terbuka"
        ]
    },
    {
        id: "LAB-09",
        name: "Mikropipet Set (10–1000 µL)",
        category: "Alat Ukur & Optik",
        icon: "pipette",
        totalStock: 10,
        availableStock: 7,
        shortDesc: "Pemindahan volume cairan skala mikroliter dengan akurasi tinggi.",
        specs: [
            "Isi Set: 3 unit (10-100 µL, 20-200 µL, 100-1000 µL)",
            "Autoclavable: Bagian tip-cone dapat disterilisasi",
            "Kelengkapan: Stand holder & 1 box yellow/blue tips"
        ]
    },
    {
        id: "LAB-10",
        name: "Conductivity & TDS Meter",
        category: "Instrumen Analitik",
        icon: "waves",
        totalStock: 5,
        availableStock: 4,
        shortDesc: "Mengukur daya hantar listrik (DHL) dan total padatan terlarut pada sampel air.",
        specs: [
            "Rentang Konduktivitas: 0.00 µS/cm – 200 mS/cm",
            "Rentang TDS: 0.00 mg/L – 100 g/L",
            "Kompensasi Suhu: Otomatis (0 – 50°C)"
        ]
    },
    {
        id: "LAB-11",
        name: "Inkubator Mikrobiologi 50L",
        category: "Mikrobiologi & Sterilisasi",
        icon: "thermometer",
        totalStock: 2,
        availableStock: 1,
        shortDesc: "Inkubasi biakan bakteri dan jamur pada suhu terkontrol stabil.",
        specs: [
            "Rentang Suhu: Suhu Ruang +5°C hingga 65°C",
            "Fluktuasi Suhu: ±0.5°C",
            "Pintu Dalam: Kaca transparan untuk observasi"
        ]
    },
    {
        id: "LAB-12",
        name: "DC Regulated Power Supply",
        category: "Elektronika & Komputasi",
        icon: "zap",
        totalStock: 6,
        availableStock: 6,
        shortDesc: "Catu daya arus searah variabel 0–30V / 0–5A untuk pengujian rangkaian elektronika.",
        specs: [
            "Output Tegangan: 0 – 30V DC (Adjustable)",
            "Output Arus: 0 – 5A",
            "Proteksi: Short-circuit & Overload protection"
        ]
    }
];

// Riwayat Awal (Contoh termasuk 1 data terlambat untuk demonstrasi status & denda Rp20.000/hari)
const defaultLoans = [
    {
        id: "TRX-842",
        name: "Zainet",
        nim: "231011700412",
        phone: "081234567890",
        purpose: "Analisis Kadar Besi Sampel Air",
        items: [{ toolId: "LAB-01", toolName: "Spektrofotometer UV-Vis", qty: 1 }],
        borrowDate: "2026-12-08",
        returnDate: "2026-12-10",
        status: "Dipinjam",
        returnedDate: null,
        fine: 0
    }
];

// State Aplikasi
let equipmentList = JSON.parse(localStorage.getItem("lab_pro_equipment")) || [];
let loanHistory = JSON.parse(localStorage.getItem("lab_pro_loans")) || JSON.parse(JSON.stringify(defaultLoans));
let borrowCart = [];
let activeModalToolId = null;

// Format Rupiah
function formatRupiah(nominal) {
    return "Rp" + Number(nominal || 0).toLocaleString("id-ID");
}

// Hitung jumlah hari keterlambatan dan total denda (Rp20.000 / hari)
function calculateLateInfo(loan) {
    const dueDate = new Date(loan.returnDate + "T00:00:00");
    const compareDateStr = (loan.status === "Dikembalikan" && loan.returnedDate)
        ? loan.returnedDate
        : new Date().toISOString().split("T")[0];
    const compareDate = new Date(compareDateStr + "T00:00:00");

    const diffMs = compareDate - dueDate;
    const lateDays = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
    const fineAmount = lateDays * LATE_FEE_PER_DAY;

    return { lateDays, fineAmount };
}

// Simpan ke LocalStorage
function saveData() {
    localStorage.setItem("lab_pro_equipment", JSON.stringify(equipmentList));
    localStorage.setItem("lab_pro_loans", JSON.stringify(loanHistory));
}

// Notifikasi Toast dengan jQuery Selector & Manipulasi Class
function showToast(msg) {
    const $toast = $("#toast");
    $toast.text(msg).addClass("show");
    setTimeout(() => $toast.removeClass("show"), 3500);
}

// Update Statistik dengan jQuery
function updateStats() {
    const totalJenis = equipmentList.length;
    const unitTersedia = equipmentList.reduce((sum, item) => sum + item.availableStock, 0);
    const totalUnit = equipmentList.reduce((sum, item) => sum + item.totalStock, 0);

    $("#stat-total-jenis").text(totalJenis);
    $("#stat-unit-tersedia").text(unitTersedia);
    $("#stat-dipinjam").text(totalUnit - unitTersedia);
}

// Render Katalog Alat (Array, Filter, ForEach, & DOM)
function renderEquipment() {
    const keyword = $("#searchInput").val().toLowerCase();
    const category = $("#categoryFilter").val();
    const status = $("#statusFilter").val();

    const filtered = equipmentList.filter(tool => {
        const matchSearch = tool.name.toLowerCase().includes(keyword) ||
                            tool.id.toLowerCase().includes(keyword) ||
                            tool.shortDesc.toLowerCase().includes(keyword);
        const matchCat = category === "all" || tool.category === category;
        const matchStatus = status === "all" ||
                            (status === "available" && tool.availableStock > 0) ||
                            (status === "empty" && tool.availableStock === 0);
        return matchSearch && matchCat && matchStatus;
    });

    const equipmentGrid = document.getElementById("equipmentGrid");
    equipmentGrid.innerHTML = "";

    if (filtered.length === 0) {
        equipmentGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:var(--text-muted); padding: 30px;">Tidak ada alat yang cocok dengan filter pencarian.</p>`;
        return;
    }

    filtered.forEach(tool => {
        const isAvailable = tool.availableStock > 0;
        const isLow = tool.availableStock === 1;
        let pillClass = isAvailable ? (isLow ? "status-low" : "status-available") : "status-empty";

        const card = document.createElement("div");
        card.className = "tool-card";
        card.innerHTML = `
            <div>
                <div class="card-top">
                    <div class="tool-icon-box">
                        <i data-lucide="${tool.icon}"></i>
                    </div>
                    <span class="status-pill ${pillClass}">
                        ${isAvailable ? `Sisa: ${tool.availableStock}/${tool.totalStock}` : 'Habis'}
                    </span>
                </div>
                <span class="tool-category">${tool.category} • ${tool.id}</span>
                <h3>${tool.name}</h3>
                <p class="tool-spec-preview">${tool.shortDesc}</p>
            </div>
            <div class="card-footer">
                <button class="btn btn-outline" onclick="openSpecModal('${tool.id}')">
                    <i data-lucide="info" style="width:15px"></i> Detail
                </button>
                <button class="btn btn-primary" ${!isAvailable ? 'disabled' : ''} onclick="addToCart('${tool.id}')">
                    <i data-lucide="plus" style="width:15px"></i> ${isAvailable ? 'Pinjam' : 'Penuh'}
                </button>
            </div>
        `;
        equipmentGrid.appendChild(card);
    });

    lucide.createIcons();
}

// Keranjang Peminjaman (Multi-Alat)
window.addToCart = function(toolId) {
    const tool = equipmentList.find(t => t.id === toolId);
    if (!tool || tool.availableStock === 0) return;

    const existing = borrowCart.find(item => item.toolId === toolId);
    if (existing) {
        if (existing.qty >= tool.availableStock) {
            showToast(`Maksimal stok tersedia untuk ${tool.name} adalah ${tool.availableStock} unit.`);
            return;
        }
        existing.qty += 1;
    } else {
        borrowCart.push({ toolId: tool.id, toolName: tool.name, qty: 1 });
    }

    renderCart();
    showToast(`+ ${tool.name} ditambahkan ke daftar pinjam.`);
};

window.updateCartQty = function(toolId, delta) {
    const itemIndex = borrowCart.findIndex(i => i.toolId === toolId);
    if (itemIndex === -1) return;

    const tool = equipmentList.find(t => t.id === toolId);
    const newQty = borrowCart[itemIndex].qty + delta;

    if (newQty <= 0) {
        borrowCart.splice(itemIndex, 1);
    } else if (newQty > tool.availableStock) {
        showToast(`Stok ${tool.name} hanya tersisa ${tool.availableStock} unit.`);
        return;
    } else {
        borrowCart[itemIndex].qty = newQty;
    }
    renderCart();
};

function renderCart() {
    const totalItems = borrowCart.reduce((sum, i) => sum + i.qty, 0);
    $("#cartSummary").text(`${borrowCart.length} Jenis (${totalItems} Unit)`);
    $("#navCartCount").text(totalItems);

    if (borrowCart.length === 0) {
        $("#cartItemsList").html(`<p class="empty-cart-msg">Belum ada alat dipilih. Klik tombol <strong>+ Pinjam</strong> pada katalog di atas.</p>`);
        return;
    }

    const html = borrowCart.map(item => `
        <div class="cart-item">
            <span><strong>${item.toolName}</strong></span>
            <div class="qty-controls">
                <button type="button" class="qty-btn" onclick="updateCartQty('${item.toolId}', -1)">-</button>
                <span>${item.qty}</span>
                <button type="button" class="qty-btn" onclick="updateCartQty('${item.toolId}', 1)">+</button>
            </div>
        </div>
    `).join("");

    $("#cartItemsList").html(html);
}

// Render Tabel Riwayat + Deteksi Terlambat + Perhitungan Denda Rp20.000/hari
function renderLoanHistory() {
    const loanHistoryBody = document.getElementById("loanHistoryBody");
    loanHistoryBody.innerHTML = "";

    if (loanHistory.length === 0) {
        loanHistoryBody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:var(--text-muted); padding:20px;">Belum ada riwayat peminjaman.</td></tr>`;
        return;
    }

    loanHistory.forEach(loan => {
        const isReturned = loan.status === "Dikembalikan";
        const { lateDays, fineAmount } = calculateLateInfo(loan);
        const isOverdue = !isReturned && lateDays > 0;

        let badgeClass = isReturned ? "badge-returned" : (isOverdue ? "badge-overdue" : "badge-active");
        let statusLabel = isReturned ? "Dikembalikan" : (isOverdue ? `Terlambat (${lateDays} hr)` : "Dipinjam");

        const itemsHtml = loan.items.map(i => `<div>• ${i.toolName} (${i.qty}x)</div>`).join("");
        const fineInfoHtml = fineAmount > 0
            ? `<div style="margin-top:5px; color:#b91c1c; font-weight:700; font-size:0.78rem;">Denda: ${formatRupiah(fineAmount)}</div>`
            : `<div style="margin-top:4px; color:var(--text-muted); font-size:0.75rem;">Denda: Rp0</div>`;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>
                <small style="color:var(--primary); font-weight:700;">${loan.id}</small><br>
                <strong>${loan.name}</strong><br>
                <small style="color:var(--text-muted)">${loan.nim}</small>
            </td>
            <td>${itemsHtml}</td>
            <td><small>${loan.borrowDate} s/d<br>${loan.returnDate}</small></td>
            <td>
                <span class="badge-status ${badgeClass}">${statusLabel}</span>
                ${fineInfoHtml}
            </td>
            <td style="display:flex; flex-direction:column; gap:5px;">
                <button class="btn btn-sm btn-receipt" onclick="openReceipt('${loan.id}')">Bukti</button>
                ${!isReturned ? `<button class="btn btn-sm btn-return" onclick="returnLoan('${loan.id}')">Kembalikan</button>` : ''}
                <button class="btn btn-sm btn-delete" onclick="deleteLoan('${loan.id}')">Hapus</button>
            </td>
        `;
        loanHistoryBody.appendChild(row);
    });
}

// Hapus Data Riwayat Peminjaman (dan pulihkan stok jika belum dikembalikan)
window.deleteLoan = function(trxId) {
    const index = loanHistory.findIndex(l => l.id === trxId);
    if (index === -1) return;

    const loan = loanHistory[index];
    if (!confirm(`Hapus data riwayat transaksi ${trxId} (${loan.name})?`)) return;

    if (loan.status !== "Dikembalikan") {
        loan.items.forEach(item => {
            const tool = equipmentList.find(t => t.id === item.toolId);
            if (tool) tool.availableStock += item.qty;
        });
    }

    loanHistory.splice(index, 1);
    saveData();
    refreshUI();
    showToast(`Data riwayat ${trxId} berhasil dihapus!`);
};

// Kembalikan Semua Alat dalam 1 Transaksi + Hitung Denda jika Terlambat
window.returnLoan = function(trxId) {
    const loan = loanHistory.find(l => l.id === trxId);
    if (!loan || loan.status === "Dikembalikan") return;

    const todayStr = new Date().toISOString().split("T")[0];
    loan.returnedDate = todayStr;
    const { lateDays, fineAmount } = calculateLateInfo(loan);

    if (lateDays > 0) {
        const confirmLate = confirm(
            `Peminjaman ${trxId} terlambat ${lateDays} hari.\n` +
            `Total denda keterlambatan (${lateDays} hari x Rp20.000): ${formatRupiah(fineAmount)}.\n\n` +
            `Konfirmasi pengembalian alat dan pelunasan denda?`
        );
        if (!confirmLate) {
            loan.returnedDate = null;
            return;
        }
    }

    loan.items.forEach(item => {
        const tool = equipmentList.find(t => t.id === item.toolId);
        if (tool) tool.availableStock += item.qty;
    });

    loan.status = "Dikembalikan";
    loan.fine = fineAmount;
    saveData();
    refreshUI();

    if (fineAmount > 0) {
        showToast(`Transaksi ${trxId} dikembalikan. Denda keterlambatan (${lateDays} hari): ${formatRupiah(fineAmount)}.`);
    } else {
        showToast(`Transaksi ${trxId} selesai tepat waktu (tanpa denda)!`);
    }
};

// Modal Spesifikasi dengan efek jQuery fadeIn / fadeOut
window.openSpecModal = function(toolId) {
    const tool = equipmentList.find(t => t.id === toolId);
    if (!tool) return;

    activeModalToolId = toolId;
    $("#modalCategory").text(tool.category);
    $("#modalTitle").text(tool.name);
    $("#modalCode").text(`Kode Inventaris: ${tool.id}`);
    $("#modalStock").text(`${tool.availableStock} dari ${tool.totalStock} Unit`);
    $("#modalSpecsList").html(tool.specs.map(s => `<li>• ${s}</li>`).join(""));

    const $btn = $("#modalBorrowBtn");
    $btn.prop("disabled", tool.availableStock === 0);
    $btn.text(tool.availableStock > 0 ? "+ Tambahkan ke Daftar Pinjam" : "Stok Habis");

    $("#specModal").css("display", "flex").hide().fadeIn(200);
};

// Modal Bukti Struk Peminjaman (Termasuk Rincian Denda Rp20.000/hari)
window.openReceipt = function(trxId) {
    const loan = loanHistory.find(l => l.id === trxId);
    if (!loan) return;

    const { lateDays, fineAmount } = calculateLateInfo(loan);
    const itemsList = loan.items.map(i => `<div>• ${i.toolName} — <strong>${i.qty} Unit</strong></div>`).join("");

    $("#receiptBody").html(`
        <div class="receipt-row"><span>Kode Transaksi:</span><strong>${loan.id}</strong></div>
        <div class="receipt-row"><span>Nama Peminjam:</span><strong>${loan.name}</strong></div>
        <div class="receipt-row"><span>NIM / NIP:</span><span>${loan.nim}</span></div>
        <div class="receipt-row"><span>Tgl Pinjam:</span><span>${loan.borrowDate}</span></div>
        <div class="receipt-row"><span>Estimasi Kembali:</span><span>${loan.returnDate}</span></div>
        <div class="receipt-row"><span>Status:</span><strong>${loan.status}</strong></div>
        <div class="receipt-row">
            <span>Keterlambatan & Denda:</span>
            <strong style="color:${fineAmount > 0 ? '#b91c1c' : 'inherit'};">
                ${lateDays > 0 ? `${lateDays} hari (${formatRupiah(fineAmount)})` : 'Tidak ada (Rp0)'}
            </strong>
        </div>
        <div class="receipt-items">
            <div style="margin-bottom:6px; font-weight:600;">Rincian Instrumen:</div>
            ${itemsList}
        </div>
        <div style="font-size:0.8rem; color:var(--text-muted);">
            <strong>Keperluan:</strong> ${loan.purpose || "-"}<br>
            <em>*Ketentuan: Denda keterlambatan Rp20.000/hari.</em>
        </div>
    `);
    $("#receiptModal").css("display", "flex").hide().fadeIn(200);
    lucide.createIcons();
};

function refreshUI() {
    updateStats();
    renderEquipment();
    renderCart();
    renderLoanHistory();
}

// Fitur AJAX: Mengambil data katalog dari alat.json tanpa reload halaman
function loadEquipmentViaAjax(forceFromJson = false) {
    if (!forceFromJson && equipmentList.length > 0) {
        $("#ajaxStatusBadge").text("(Data tersimpan lokal siap)");
        refreshUI();
        return;
    }

    $.ajax({
        url: "alat.json",
        method: "GET",
        dataType: "json",
        success: function(data) {
            equipmentList = data;
            saveData();
            refreshUI();
            $("#ajaxStatusBadge").text("(Dimuat via AJAX dari alat.json)");
            if (forceFromJson) {
                showToast("Berhasil memuat ulang katalog dari alat.json via AJAX!");
            }
        },
        error: function() {
            // Fallback otomatis jika dibuka via file:// tanpa HTTP server
            equipmentList = JSON.parse(JSON.stringify(defaultEquipment));
            saveData();
            refreshUI();
            $("#ajaxStatusBadge").text("(Mode lokal / fallback)");
            if (forceFromJson) {
                showToast("Data katalog dimuat dari penyimpanan lokal.");
            }
        }
    });
}

// Event Handling dengan jQuery (.on, .submit, .click, .fadeOut, .slideToggle)
$(document).ready(function() {
    // Set tanggal hari ini
    document.getElementById("borrowDate").valueAsDate = new Date();

    // Terapkan tema tersimpan
    if (localStorage.getItem("lab_theme") === "dark") {
        $("body").addClass("dark-mode");
    }

    // Muat data awal via AJAX
    loadEquipmentViaAjax(false);

    // Filter real-time
    $("#searchInput").on("input", renderEquipment);
    $("#categoryFilter, #statusFilter").on("change", renderEquipment);

    // Efek jQuery slideToggle untuk panel informasi panduan
    $("#toggleGuideBtn").on("click", function() {
        $("#infoPanel").slideToggle(250);
    });

    // Tombol pemicu AJAX manual untuk demonstrasi tanpa reload
    $("#ajaxReloadBtn").on("click", function() {
        loadEquipmentViaAjax(true);
    });

    // Dark Mode Toggle
    $("#themeToggle").on("click", function() {
        $("body").toggleClass("dark-mode");
        localStorage.setItem("lab_theme", $("body").hasClass("dark-mode") ? "dark" : "light");
    });

    // Reset Data Demo
    $("#resetDemoBtn").on("click", function() {
        if (confirm("Reset semua data stok dan riwayat peminjaman ke kondisi awal?")) {
            localStorage.removeItem("lab_pro_equipment");
            localStorage.removeItem("lab_pro_loans");
            location.reload();
        }
    });

    // Tombol Pinjam dari dalam Modal Spesifikasi
    $("#modalBorrowBtn").on("click", function() {
        if (activeModalToolId) {
            addToCart(activeModalToolId);
            $("#specModal").fadeOut(200);
        }
    });

    // Tutup Modal dengan jQuery fadeOut
    $("#closeModal").on("click", function() {
        $("#specModal").fadeOut(200);
    });
    $("#closeReceiptModal").on("click", function() {
        $("#receiptModal").fadeOut(200);
    });

    // Validasi & Submit Formulir Peminjaman
    $("#loanForm").on("submit", function(e) {
        e.preventDefault();

        const name = $("#borrowerName").val().trim();
        const nim = $("#borrowerId").val().trim();
        const phone = $("#borrowerPhone").val().trim();
        const borrowDate = $("#borrowDate").val();
        const returnDate = $("#returnDate").val();
        const purpose = $("#loanPurpose").val().trim();

        // Validasi keranjang alat
        if (borrowCart.length === 0) {
            showToast("Kesalahan: Pilih minimal 1 alat dari katalog terlebih dahulu!");
            document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
            return;
        }

        // Validasi input kosong
        if (!name || !nim || !phone || !borrowDate || !returnDate || !purpose) {
            showToast("Kesalahan: Semua kolom formulir wajib diisi!");
            return;
        }

        // Validasi format nomor telepon minimal 10 digit angka
        if (!/^[0-9]{10,15}$/.test(phone)) {
            showToast("Kesalahan: Nomor WhatsApp harus berupa 10–15 digit angka!");
            return;
        }

        // Validasi tanggal pengembalian
        if (returnDate < borrowDate) {
            showToast("Kesalahan: Tanggal kembali tidak boleh sebelum tanggal pinjam!");
            return;
        }

        // Kurangi stok masing-masing alat
        borrowCart.forEach(item => {
            const tool = equipmentList.find(t => t.id === item.toolId);
            if (tool) tool.availableStock -= item.qty;
        });

        const trxId = "TRX-" + Math.floor(100 + Math.random() * 900);
        const newLoan = {
            id: trxId,
            name,
            nim,
            phone,
            purpose,
            items: [...borrowCart],
            borrowDate,
            returnDate,
            status: "Dipinjam",
            returnedDate: null,
            fine: 0
        };

        loanHistory.unshift(newLoan);
        borrowCart = [];
        saveData();
        refreshUI();
        this.reset();
        document.getElementById("borrowDate").valueAsDate = new Date();
        showToast(`Berhasil! Peminjaman ${trxId} telah dicatat.`);
        openReceipt(trxId);
    });
});