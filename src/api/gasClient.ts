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
      message: "VITE_GAS_API_URL belum dikonfigurasi di file .env",
    };
  }

  try {
    const response = await fetch(API_URL, {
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

    if (!response.ok) {
      return { ok: false, message: `HTTP Error ${response.status}` };
    }

    const result = (await response.json()) as GasResponse<T>;
    return result;
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : "Gagal terhubung ke server GAS",
    };
  }
}
