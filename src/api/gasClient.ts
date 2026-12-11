import type { DashboardPayload, UserProfile } from "../types/tracker";

const API_URL = import.meta.env.VITE_GAS_API_URL as string;

export interface GasResponse<T = unknown> {
  ok: boolean;
  data?: T;
  message?: string;
}

export async function callGasApi<T = unknown>(
  action: string,
  payload: Record<string, unknown> = {},
  token?: string | null,
): Promise<GasResponse<T>> {
  if (!API_URL) {
    return {
      ok: false,
      message: "VITE_GAS_API_URL belum diatur di file .env",
    };
  }

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({
        action,
        token: token ?? null,
        data: payload,
      }),
    });

    if (!res.ok) {
      return { ok: false, message: `HTTP Error ${res.status}` };
    }

    return (await res.json()) as GasResponse<T>;
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Gagal menghubungi server GAS.",
    };
  }
}

export const api = {
  login: (email: string, password: string) =>
    callGasApi<{ token: string; user: UserProfile }>("login", {
      email,
      password,
    }),

  getDashboardData: (token: string, periode?: string) =>
    callGasApi<DashboardPayload>("getDashboardData", { periode }, token),

  createProject: (token: string, payload: Partial<Record<string, unknown>>) =>
    callGasApi<{ project_id: string }>("createProject", payload, token),

  updateProject: (token: string, payload: Record<string, unknown>) =>
    callGasApi("updateProject", payload, token),

  deleteProject: (token: string, project_id: string) =>
    callGasApi("deleteProject", { project_id }, token),

  createLog: (token: string, payload: Record<string, unknown>) =>
    callGasApi<{ log_id: string }>("createLog", payload, token),

  updateLog: (token: string, payload: Record<string, unknown>) =>
    callGasApi("updateLog", payload, token),

  deleteLog: (token: string, log_id: string) =>
    callGasApi("deleteLog", { log_id }, token),

  createTarget: (token: string, payload: Record<string, unknown>) =>
    callGasApi<{ target_id: string }>("createTarget", payload, token),

  updateTargetRealization: (token: string, payload: Record<string, unknown>) =>
    callGasApi("updateTargetRealization", payload, token),
};
