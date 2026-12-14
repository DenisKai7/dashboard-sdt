import type {
  DailyLogEntry,
  DashboardPayload,
  ProjectAssignment,
  TargetKpiItem,
  UserProfile,
} from "../types/tracker";

const API_BASE_URL = import.meta.env.VITE_GAS_API_URL || "";

async function sha256Hex(plainText: string): Promise<string> {
  const buf = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(plainText),
  );
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function callApi<T>(
  action: string,
  payload?: Record<string, unknown>,
): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error("VITE_GAS_API_URL belum dikonfigurasi");
  }
  const response = await fetch(API_BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action, ...(payload || {}) }),
  });
  const json = await response.json();
  if (!json.ok) {
    throw new Error(json.message || "Gagal memproses permintaan API");
  }
  return json.data as T;
}

export const FALLBACK_USERS: UserProfile[] = [
  {
    user_id: "USR-001",
    nama: "Agus Mulyono",
    email: "agus.mulyono@shelter.co.id",
    role: "manager",
    sub_divisi: "ALL",
    jabatan: "Koordinator / Pimpinan SDT-STC",
    is_active: true,
  },
  {
    user_id: "USR-002",
    nama: "Nanang Abdul Rahman",
    email: "nanang.ar@shelter.co.id",
    role: "karyawan",
    sub_divisi: "SDT",
    jabatan: "Operasional & Trainer Lapangan",
    is_active: true,
  },
  {
    user_id: "USR-003",
    nama: "Wahyudin",
    email: "wahyudin@shelter.co.id",
    role: "karyawan",
    sub_divisi: "SDT",
    jabatan: "Operasional Patroli & Call Site",
    is_active: true,
  },
  {
    user_id: "USR-004",
    nama: "M. Khusaini",
    email: "m.khusaini@shelter.co.id",
    role: "karyawan",
    sub_divisi: "SDT",
    jabatan: "Site Survey, Assessment & Penempatan",
    is_active: true,
  },
  {
    user_id: "USR-005",
    nama: "M. Nurkholis",
    email: "m.nurkholis@shelter.co.id",
    role: "karyawan",
    sub_divisi: "SDT",
    jabatan: "Site Operations & Trainer",
    is_active: true,
  },
  {
    user_id: "USR-006",
    nama: "Imam Budi Utomo",
    email: "imam.budi@shelter.co.id",
    role: "karyawan",
    sub_divisi: "SDT",
    jabatan: "Lead Trainer & Supervisi Team",
    is_active: true,
  },
  {
    user_id: "USR-007",
    nama: "Amir Hizbulloh",
    email: "amir.hizbulloh@shelter.co.id",
    role: "karyawan",
    sub_divisi: "STC",
    jabatan: "Koordinasi, Sales & Trainer (STC)",
    is_active: true,
  },
  {
    user_id: "USR-008",
    nama: "Khoirul Muttaqin",
    email: "khoirul.mt@shelter.co.id",
    role: "karyawan",
    sub_divisi: "STC",
    jabatan: "Sales Lapangan, Sarpras & Trainer",
    is_active: true,
  },
  {
    user_id: "USR-009",
    nama: "Aviane Anggraini",
    email: "aviane@shelter.co.id",
    role: "karyawan",
    sub_divisi: "STC",
    jabatan: "Tele Sales & Digital Marketing STC",
    is_active: true,
  },
  {
    user_id: "USR-010",
    nama: "Naimatus Su'adah",
    email: "naimatus.s@shelter.co.id",
    role: "karyawan",
    sub_divisi: "STC",
    jabatan: "Tele Sales, Ads Follow-up & Admin Diklat",
    is_active: true,
  },
  {
    user_id: "USR-011",
    nama: "Avisa Nur R",
    email: "avisa@shelter.co.id",
    role: "karyawan",
    sub_divisi: "STC",
    jabatan: "Administrasi Pelatihan & Database Diklat",
    is_active: true,
  },
  {
    user_id: "USR-012",
    nama: "Syaputra Rabbani",
    email: "syaputra@shelter.co.id",
    role: "karyawan",
    sub_divisi: "STC",
    jabatan: "Sales Klien, Konten Video & Ads Follow-up",
    is_active: true,
  },
  {
    user_id: "USR-013",
    nama: "Fajar Bagus",
    email: "fajar.bagus@shelter.co.id",
    role: "karyawan",
    sub_divisi: "STC",
    jabatan: "Creative Design, Website & Sales Klien",
    is_active: true,
  },
  {
    user_id: "USR-014",
    nama: "Support Bp. Thonang",
    email: "thonang@shelter.co.id",
    role: "karyawan",
    sub_divisi: "SDT",
    jabatan: "Support Trainer GSU & SIG",
    is_active: true,
  },
];

const FALLBACK_DEFAULT_HASH =
  "529995b0c74fc987933b37cfb0a677865cbf5bd1fbf2010cafddfb4c8ec463be";

export const FALLBACK_PROJECTS: ProjectAssignment[] = [
  {
    project_id: "PRJ-20261201-101",
    judul_projek: "Pelaksanaan Sertifikasi BNSP Security Batch 18",
    deskripsi:
      "Koordinasi asesor BNSP, verifikasi berkas 45 peserta, dan kesiapan TUK",
    sub_divisi: "STC",
    pic_user_id: "USR-007",
    assigned_by: "USR-001",
    prioritas: "High",
    start_date: "2026-11-20",
    deadline: "2026-12-09",
    status_projek: "Blocked",
    progress_persen: 65,
    catatan_manager: "Menunggu konfirmasi jadwal asesor utama BNSP",
    updated_at: "2026-12-14T08:30:00Z",
  },
  {
    project_id: "PRJ-20261201-102",
    judul_projek: "Rekap & Penerbitan Tanda Terima Perpanjangan KTA",
    deskripsi:
      "Validasi data KTA satpam aktif & distribusi tanda terima otomatis",
    sub_divisi: "STC",
    pic_user_id: "USR-011",
    assigned_by: "USR-001",
    prioritas: "High",
    start_date: "2026-11-25",
    deadline: "2026-12-12",
    status_projek: "Waiting Review",
    progress_persen: 92,
    catatan_manager: "Cek ulang nomor registrasi 3 peserta luar kota",
    updated_at: "2026-12-14T09:00:00Z",
  },
  {
    project_id: "PRJ-20261201-103",
    judul_projek: "Training of Trainers (ToT) Internal Instruktur",
    deskripsi:
      "Penyegaran metodologi pembelajaran & simulasi lapangan instruktur SDT",
    sub_divisi: "SDT",
    pic_user_id: "USR-006",
    assigned_by: "USR-001",
    prioritas: "High",
    start_date: "2026-11-15",
    deadline: "2026-12-08",
    status_projek: "In Progress",
    progress_persen: 80,
    catatan_manager: "Sesi praktik micro-teaching dijadwalkan ulang",
    updated_at: "2026-12-13T16:15:00Z",
  },
  {
    project_id: "PRJ-20261202-104",
    judul_projek: "Audit Kepatuhan Patrol Site & Call Site Triwulan IV",
    deskripsi:
      "Supervisi 65 titik patroli dan evaluasi respon call site client",
    sub_divisi: "SDT",
    pic_user_id: "USR-002",
    assigned_by: "USR-001",
    prioritas: "Medium",
    start_date: "2026-12-01",
    deadline: "2026-12-20",
    status_projek: "In Progress",
    progress_persen: 74,
    catatan_manager: "Prioritaskan area industri Surabaya & Sidoarjo",
    updated_at: "2026-12-14T07:45:00Z",
  },
  {
    project_id: "PRJ-20261203-105",
    judul_projek: "Kampanye Digital & Funnel Tele Sales Diklat Gada Pratama",
    deskripsi:
      "Eksekusi 1.200 panggilan tele sales & follow-up leads iklan Instagram",
    sub_divisi: "STC",
    pic_user_id: "USR-009",
    assigned_by: "USR-001",
    prioritas: "High",
    start_date: "2026-12-01",
    deadline: "2026-12-28",
    status_projek: "In Progress",
    progress_persen: 68,
    catatan_manager: "Fokus konversi leads Hot ke closing DP",
    updated_at: "2026-12-14T09:10:00Z",
  },
  {
    project_id: "PRJ-20261204-106",
    judul_projek:
      "Pembaruan Landing Page & Katalog Digital Shelter Training Center",
    deskripsi:
      "Update profil program Gada Pratama, Madya, Utama & K3 BNSP 2026",
    sub_divisi: "STC",
    pic_user_id: "USR-013",
    assigned_by: "USR-001",
    prioritas: "Medium",
    start_date: "2026-11-18",
    deadline: "2026-12-10",
    status_projek: "Completed",
    progress_persen: 100,
    catatan_manager: "Sudah live di sheltertrainingcenter.id",
    updated_at: "2026-12-10T17:00:00Z",
  },
  {
    project_id: "PRJ-20261205-107",
    judul_projek: "Site Survey & Assessment Penempatan SDM Client Baru",
    deskripsi:
      "Pemetaan kebutuhan personel keamanan & cleaning service site Gresik",
    sub_divisi: "SDT",
    pic_user_id: "USR-004",
    assigned_by: "USR-001",
    prioritas: "Medium",
    start_date: "2026-12-05",
    deadline: "2026-12-22",
    status_projek: "Open",
    progress_persen: 35,
    catatan_manager: "Koordinasikan hasil survey dengan tim operasional",
    updated_at: "2026-12-12T14:20:00Z",
  },
  {
    project_id: "PRJ-20261206-108",
    judul_projek: "Penyiapan Sarpras & Simulasi Tanggap Darurat APAR/P3K",
    deskripsi: "Inspeksi APAR, AED, dan perlengkapan simulasi lapangan STC",
    sub_divisi: "STC",
    pic_user_id: "USR-008",
    assigned_by: "USR-001",
    prioritas: "Low",
    start_date: "2026-12-02",
    deadline: "2026-12-18",
    status_projek: "In Progress",
    progress_persen: 85,
    catatan_manager: "Pastikan tabung APAR latihan terisi penuh",
    updated_at: "2026-12-13T11:05:00Z",
  },
];

export const FALLBACK_DAILY_LOGS: DailyLogEntry[] = [
  {
    log_id: "LOG-20261214-1001",
    tanggal: "2026-12-14",
    user_id: "USR-007",
    project_id: "PRJ-20261201-101",
    kategori_jobdesc: "Projek Penugasan",
    aktivitas:
      "Koordinasi ulang jadwal uji kompetensi BNSP dengan LSP Security",
    output_hasil: "Draft jadwal revisi terkirim ke LSP",
    status: "Blocked",
    kendala: "Asesor utama bentrok jadwal luar pulau hingga 18 Des",
    created_at: "2026-12-14T08:15:00Z",
  },
  {
    log_id: "LOG-20261214-1002",
    tanggal: "2026-12-14",
    user_id: "USR-011",
    project_id: "PRJ-20261201-102",
    kategori_jobdesc: "Administrasi & KTA",
    aktivitas: "Verifikasi berkas perpanjangan KTA & generate tanda terima PDF",
    output_hasil: "38 tanda terima PDF terarsip di Google Drive",
    status: "Done",
    kendala: "",
    created_at: "2026-12-14T09:20:00Z",
  },
  {
    log_id: "LOG-20261214-1003",
    tanggal: "2026-12-14",
    user_id: "USR-002",
    project_id: "PRJ-20261202-104",
    kategori_jobdesc: "Rutinitas Divisi",
    aktivitas:
      "Patrol site & call site pengecekan kedisiplinan anggota jaga pagi",
    output_hasil: "12 site terpantau aman & nihil temuan",
    status: "Done",
    kendala: "",
    created_at: "2026-12-14T10:05:00Z",
  },
  {
    log_id: "LOG-20261213-1004",
    tanggal: "2026-12-13",
    user_id: "USR-009",
    project_id: "PRJ-20261203-105",
    kategori_jobdesc: "Projek Penugasan",
    aktivitas:
      "Tele sales database perusahaan manufaktur & kirim penawaran inhouse",
    output_hasil: "65 panggilan keluar, 6 janji ketemu klien",
    status: "Done",
    kendala: "",
    created_at: "2026-12-13T16:30:00Z",
  },
  {
    log_id: "LOG-20261213-1005",
    tanggal: "2026-12-13",
    user_id: "USR-006",
    project_id: "PRJ-20261201-103",
    kategori_jobdesc: "Projek Penugasan",
    aktivitas: "Pendampingan penyusunan RPP & modul simulasi Gada Madya",
    output_hasil: "4 modul instruktur selesai direview",
    status: "In Progress",
    kendala: "",
    created_at: "2026-12-13T15:45:00Z",
  },
];

export const FALLBACK_TARGETS_KPI: TargetKpiItem[] = [
  {
    target_id: "TGT-202612-101",
    periode: "2026-12",
    user_id: "USR-002",
    indikator_kpi: "Patrol Site & Call Site Bulanan",
    target_angka: 130,
    realisasi_angka: 108,
    satuan: "Site",
    capaian_persen: 83.1,
    catatan: "Progres minggu ke-2 Desember",
  },
  {
    target_id: "TGT-202612-102",
    periode: "2026-12",
    user_id: "USR-003",
    indikator_kpi: "Patrol Site & Call Site Operasional",
    target_angka: 130,
    realisasi_angka: 104,
    satuan: "Site",
    capaian_persen: 80.0,
    catatan: "Sesuai jadwal patroli rutin",
  },
  {
    target_id: "TGT-202612-103",
    periode: "2026-12",
    user_id: "USR-004",
    indikator_kpi: "Site Survey & Assessment Penempatan",
    target_angka: 12,
    realisasi_angka: 9,
    satuan: "Site",
    capaian_persen: 75.0,
    catatan: "3 site dalam jadwal survey minggu depan",
  },
  {
    target_id: "TGT-202612-104",
    periode: "2026-12",
    user_id: "USR-005",
    indikator_kpi: "Training Site SIG & GSU",
    target_angka: 258,
    realisasi_angka: 215,
    satuan: "Personel",
    capaian_persen: 83.3,
    catatan: "Penyegaran rutin site berjalan lancar",
  },
  {
    target_id: "TGT-202612-105",
    periode: "2026-12",
    user_id: "USR-006",
    indikator_kpi: "Supervisi Training Site & Sertifikasi",
    target_angka: 645,
    realisasi_angka: 560,
    satuan: "Personel",
    capaian_persen: 86.8,
    catatan: "Termasuk pembinaan instruktur",
  },
  {
    target_id: "TGT-202612-106",
    periode: "2026-12",
    user_id: "USR-007",
    indikator_kpi: "Sertifikasi Gada Pratama & Tindak Lanjut Klien",
    target_angka: 26,
    realisasi_angka: 20,
    satuan: "Peserta/Klien",
    capaian_persen: 76.9,
    catatan: "Menunggu konfirmasi batch BNSP",
  },
  {
    target_id: "TGT-202612-107",
    periode: "2026-12",
    user_id: "USR-008",
    indikator_kpi: "Kunjungan Sales & Penyiapan Sarpras Diklat",
    target_angka: 15,
    realisasi_angka: 13,
    satuan: "Kegiatan",
    capaian_persen: 86.7,
    catatan: "Sarpras siap 100% untuk kelas Desember",
  },
  {
    target_id: "TGT-202612-108",
    periode: "2026-12",
    user_id: "USR-009",
    indikator_kpi: "Tele Sales & Janji Ketemu Klien",
    target_angka: 1250,
    realisasi_angka: 980,
    satuan: "Panggilan",
    capaian_persen: 78.4,
    catatan: "Konversi prospek meningkat 12%",
  },
  {
    target_id: "TGT-202612-109",
    periode: "2026-12",
    user_id: "USR-010",
    indikator_kpi: "Tele Sales & Follow-Up Iklan Digital",
    target_angka: 1250,
    realisasi_angka: 1020,
    satuan: "Panggilan",
    capaian_persen: 81.6,
    catatan: "Leads IG & Meta Ads ter-follow up",
  },
  {
    target_id: "TGT-202612-110",
    periode: "2026-12",
    user_id: "USR-011",
    indikator_kpi: "Administrasi Pelatihan & Penerbitan KTA",
    target_angka: 50,
    realisasi_angka: 44,
    satuan: "Berkas",
    capaian_persen: 88.0,
    catatan: "Arsip tanda terima KTA terupdate",
  },
  {
    target_id: "TGT-202612-111",
    periode: "2026-12",
    user_id: "USR-012",
    indikator_kpi: "Produksi Konten Video & Tindak Lanjut Klien",
    target_angka: 20,
    realisasi_angka: 17,
    satuan: "Konten/Klien",
    capaian_persen: 85.0,
    catatan: "Reels edukasi K3 & Gada Pratama",
  },
  {
    target_id: "TGT-202612-112",
    periode: "2026-12",
    user_id: "USR-013",
    indikator_kpi: "Design Pemasaran & Website Pelatihan",
    target_angka: 18,
    realisasi_angka: 16,
    satuan: "Deliverable",
    capaian_persen: 88.9,
    catatan: "Update katalog digital selesai",
  },
];

export async function loginUserApi(
  email: string,
  password: string,
): Promise<UserProfile> {
  const passwordHash = await sha256Hex(password);
  if (!API_BASE_URL) {
    const found = FALLBACK_USERS.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.is_active,
    );
    if (!found || passwordHash !== FALLBACK_DEFAULT_HASH) {
      throw new Error("Email atau password salah.");
    }
    return found;
  }
  return callApi<UserProfile>("login", { email, password_hash: passwordHash });
}

export async function fetchDashboardData(): Promise<DashboardPayload> {
  if (!API_BASE_URL) {
    return {
      users: FALLBACK_USERS,
      projects: FALLBACK_PROJECTS,
      dailyLogs: FALLBACK_DAILY_LOGS,
      targetsKpi: FALLBACK_TARGETS_KPI,
    };
  }
  return callApi<DashboardPayload>("getDashboardData");
}

export async function createProjectApi(
  payload: Record<string, unknown>,
): Promise<ProjectAssignment> {
  if (!API_BASE_URL) {
    return {
      project_id: `PRJ-${Date.now()}`,
      judul_projek: String(payload.judul_projek || ""),
      deskripsi: String(payload.deskripsi || ""),
      sub_divisi: (payload.sub_divisi as "SDT" | "STC") || "SDT",
      pic_user_id: String(payload.pic_user_id || ""),
      assigned_by: String(payload.assigned_by || "USR-001"),
      prioritas:
        (payload.prioritas as ProjectAssignment["prioritas"]) || "Medium",
      start_date: String(payload.start_date || ""),
      deadline: String(payload.deadline || ""),
      status_projek: "Open",
      progress_persen: 0,
      catatan_manager: String(payload.catatan_manager || ""),
      updated_at: new Date().toISOString(),
    };
  }
  return callApi<ProjectAssignment>("createProject", payload);
}

export async function updateProjectApi(
  payload: Record<string, unknown>,
): Promise<ProjectAssignment> {
  if (!API_BASE_URL) {
    return {
      ...(payload as unknown as ProjectAssignment),
      updated_at: new Date().toISOString(),
    };
  }
  return callApi<ProjectAssignment>("updateProject", payload);
}

export async function createDailyLogApi(
  payload: Record<string, unknown>,
): Promise<DailyLogEntry> {
  if (!API_BASE_URL) {
    return {
      log_id: `LOG-${Date.now()}`,
      tanggal: String(payload.tanggal || new Date().toISOString().slice(0, 10)),
      user_id: String(payload.user_id || ""),
      project_id: String(payload.project_id || ""),
      kategori_jobdesc:
        (payload.kategori_jobdesc as DailyLogEntry["kategori_jobdesc"]) ||
        "Rutinitas Divisi",
      aktivitas: String(payload.aktivitas || ""),
      output_hasil: String(payload.output_hasil || ""),
      status: (payload.status as DailyLogEntry["status"]) || "In Progress",
      kendala: String(payload.kendala || ""),
      created_at: new Date().toISOString(),
    };
  }
  return callApi<DailyLogEntry>("createDailyLog", payload);
}
