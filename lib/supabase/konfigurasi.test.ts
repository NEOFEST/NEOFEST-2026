import { afterEach, describe, expect, it, vi } from "vitest";
import { asalRequest, supabaseTerkonfigurasi, tujuanAman } from "./konfigurasi";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("supabaseTerkonfigurasi", () => {
  it("mengembalikan true jika URL dan publishable key terisi", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://contoh.supabase.co");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "sb_publishable_123");
    expect(supabaseTerkonfigurasi()).toBe(true);
  });

  it("mengembalikan false jika salah satu env kosong", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://contoh.supabase.co");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "");
    expect(supabaseTerkonfigurasi()).toBe(false);

    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "sb_publishable_123");
    expect(supabaseTerkonfigurasi()).toBe(false);
  });
});

describe("tujuanAman", () => {
  it("mengizinkan path internal yang valid", () => {
    expect(tujuanAman("/admin")).toBe("/admin");
    expect(tujuanAman("/presensi?hari=1")).toBe("/presensi?hari=1");
    expect(tujuanAman(" /akun ")).toBe("/akun");
  });

  it("menolak open redirect dan kembali ke fallback", () => {
    expect(tujuanAman("https://evil.com")).toBe("/akun");
    expect(tujuanAman("//evil.com/phish")).toBe("/akun");
    expect(tujuanAman("/\\evil.com")).toBe("/akun");
    expect(tujuanAman("/admin\r\nLocation: https://evil.com")).toBe("/akun");
    expect(tujuanAman(undefined, "/presensi")).toBe("/presensi");
    expect(tujuanAman("", "")).toBe("");
  });
});

describe("asalRequest", () => {
  it("memakai origin request di mode development", () => {
    vi.stubEnv("NODE_ENV", "development");
    const req = new Request("http://localhost:3000/auth/callback", {
      headers: { "x-forwarded-host": "neofest.example.com" },
    });
    expect(asalRequest(req)).toBe("http://localhost:3000");
  });

  it("menghormati x-forwarded-host di luar development", () => {
    vi.stubEnv("NODE_ENV", "production");
    const req = new Request("http://127.0.0.1:3000/auth/callback", {
      headers: {
        "x-forwarded-host": "neofest.itera.ac.id",
        "x-forwarded-proto": "https",
      },
    });
    expect(asalRequest(req)).toBe("https://neofest.itera.ac.id");
  });
});
