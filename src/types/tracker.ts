export type UserRole = "manager" | "karyawan";
export type SubDivisi = "ALL" | "SDT" | "STC";
export type PriorityLevel = "Low" | "Medium" | "High";
export type ProjectStatus =
  | "Open"
  | "In Progress"
  | "Blocked"
  | "Waiting Review"
  | "Revision"
  | "Completed";

export type JobdescCategory =
  | "Rutinitas Divisi"
  | "Projek Penugasan"
  | "Administrasi & KTA"
  | "Koordinasi";

export type DailyLogStatus = "In Progress" | "Done" | "Blocked";

export interface UserProfile {
  user_id: string;
  nama: string;
  email: string;
  role: UserRole;
  sub_divisi: SubDivisi;
  jabatan: string;
  is_active: boolean;
}

export interface ProjectAssignment {
  project_id: string;
  judul_projek: string;
  deskripsi: string;
  sub_divisi: "SDT" | "STC";
  pic_user_id: string;
  assigned_by: string;
  prioritas: PriorityLevel;
  start_date: string;
  deadline: string;
  status_projek: ProjectStatus;
  progress_persen: number;
  catatan_manager: string;
  updated_at: string;
}

export interface DailyLogEntry {
  log_id: string;
  tanggal: string;
  user_id: string;
  project_id: string;
  kategori_jobdesc: JobdescCategory;
  aktivitas: string;
  output_hasil: string;
  status: DailyLogStatus;
  kendala: string;
  created_at: string;
}

export interface TargetKpiItem {
  target_id: string;
  periode: string;
  user_id: string;
  indikator_kpi: string;
  target_angka: number;
  realisasi_angka: number;
  satuan: string;
  capaian_persen: number;
  catatan: string;
}

export interface DashboardPayload {
  users: UserProfile[];
  projects: ProjectAssignment[];
  dailyLogs: DailyLogEntry[];
  targetsKpi: TargetKpiItem[];
}
