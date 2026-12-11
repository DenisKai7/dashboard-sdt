export type Role = "karyawan" | "manager";
export type SubDivisi = "SDT" | "STC" | "ALL";
export type ProjectStatus =
  | "Open"
  | "In Progress"
  | "Blocked"
  | "Waiting Review"
  | "Revision"
  | "Completed";
export type PriorityLevel = "Low" | "Medium" | "High";
export type LogCategory =
  | "Rutinitas Divisi"
  | "Projek Penugasan"
  | "Administrasi & KTA"
  | "Koordinasi";
export type LogStatus = "In Progress" | "Done" | "Blocked";

export interface UserProfile {
  user_id: string;
  nama: string;
  email: string;
  role: Role;
  sub_divisi: SubDivisi;
  jabatan: string;
  is_active?: boolean;
  exp?: number;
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

export interface DailyLog {
  log_id: string;
  tanggal: string;
  user_id: string;
  project_id: string;
  kategori_jobdesc: LogCategory;
  aktivitas: string;
  output_hasil: string;
  status: LogStatus;
  kendala: string;
  created_at: string;
}

export interface TargetKPI {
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

export interface DashboardAlerts {
  overdueProjects: ProjectAssignment[];
  blockedProjects: ProjectAssignment[];
  blockedLogs: DailyLog[];
  idleEmployees: UserProfile[];
}

export interface DashboardPayload {
  users: UserProfile[];
  allEmployees: UserProfile[];
  projects: ProjectAssignment[];
  logs: DailyLog[];
  targets: TargetKPI[];
  alerts: DashboardAlerts;
}
