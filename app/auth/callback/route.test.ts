import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const exchangeCodeForSessionMock = vi.fn();
const cookieStoreSetMock = vi.fn();

vi.mock("next/headers", () => ({
  cookies: vi.fn(async () => ({
    getAll: () => [],
    set: cookieStoreSetMock,
  })),
}));

vi.mock("@supabase/ssr", () => ({
  createServerClient: vi.fn(
    (
      _url: string,
      _key: string,
      options: {
        cookies: {
          setAll: (
            daftar: Array<{ name: string; value: string; options?: Record<string, unknown> }>,
          ) => void;
        };
      },
    ) => ({
      auth: {
        exchangeCodeForSession: async (code: string) => {
          const hasil = await exchangeCodeForSessionMock(code);
          if (!hasil?.error) {
            options.cookies.setAll([
              { name: "sb-access-token", value: "token-sesi", options: { path: "/" } },
            ]);
          }
          return hasil;
        },
      },
    }),
  ),
}));

import { GET } from "./route";

beforeEach(() => {
  exchangeCodeForSessionMock.mockReset();
  cookieStoreSetMock.mockReset();
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://contoh.supabase.co");
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "sb_publishable_123");
  vi.stubEnv("NODE_ENV", "development");
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("GET /auth/callback", () => {
  it("menukar code, memasang cookie sesi pada redirect response, dan mengarahkan ke tujuan aman", async () => {
    exchangeCodeForSessionMock.mockResolvedValue({ error: null });

    const res = await GET(new Request("http://localhost:3000/auth/callback?code=abc&next=/presensi"));
    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toBe("http://localhost:3000/presensi");
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(res.headers.get("set-cookie")).toContain("sb-access-token=token-sesi");
    expect(exchangeCodeForSessionMock).toHaveBeenCalledWith("abc");
  });

  it("menolak open redirect pada parameter next", async () => {
    exchangeCodeForSessionMock.mockResolvedValue({ error: null });

    const res = await GET(new Request("http://localhost:3000/auth/callback?code=abc&next=//evil.com"));
    expect(res.headers.get("location")).toBe("http://localhost:3000/akun");
  });

  it("mengembalikan ke /presensi?galat=1 jika login dari /presensi gagal", async () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    exchangeCodeForSessionMock.mockResolvedValue({ error: new Error("invalid grant") });

    const res = await GET(new Request("http://localhost:3000/auth/callback?code=bad&next=/presensi"));
    expect(res.headers.get("location")).toBe("http://localhost:3000/presensi?galat=1");
    spy.mockRestore();
  });

  it("mempertahankan next pada /login?galat=1 saat login /admin dibatalkan", async () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});

    const res = await GET(
      new Request("http://localhost:3000/auth/callback?error=access_denied&next=/admin"),
    );
    expect(res.headers.get("location")).toBe("http://localhost:3000/login?galat=1&next=%2Fadmin");
    expect(exchangeCodeForSessionMock).not.toHaveBeenCalled();
    spy.mockRestore();
  });

  it("menghormati x-forwarded-host saat produksi", async () => {
    vi.stubEnv("NODE_ENV", "production");
    exchangeCodeForSessionMock.mockResolvedValue({ error: null });

    const req = new Request("http://127.0.0.1:3000/auth/callback?code=ok&next=/admin", {
      headers: {
        "x-forwarded-host": "neofest.itera.ac.id",
        "x-forwarded-proto": "https",
      },
    });
    const res = await GET(req);
    expect(res.headers.get("location")).toBe("https://neofest.itera.ac.id/admin");
  });
});
