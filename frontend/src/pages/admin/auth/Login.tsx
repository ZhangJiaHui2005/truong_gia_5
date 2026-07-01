import { createSignal, Show } from "solid-js";
import { useNavigate } from "@solidjs/router";

// Dùng path tương đối, đi qua Vite proxy ("/api" -> http://localhost:5000) trong vite.config.ts
const API_PREFIX = "/api/admin/users";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = createSignal("");
  const [password, setPassword] = createSignal("");
  const [error, setError] = createSignal("");
  const [loading, setLoading] = createSignal(false);

  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${API_PREFIX}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // bắt buộc để trình duyệt nhận & lưu cookie httpOnly
        body: JSON.stringify({ email: email(), password: password() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Đăng nhập thất bại");
        return;
      }

      navigate("/admin", { replace: true });
    } catch {
      setError("Không thể kết nối tới server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div class="flex min-h-screen items-center justify-center bg-muted/40 px-4">
      <div class="w-full max-w-sm rounded-xl border bg-background p-6 shadow-sm">
        <h1 class="mb-1 text-2xl font-semibold">Đăng nhập Admin</h1>
        <p class="mb-6 text-sm text-muted-foreground">
          Nhập email và mật khẩu để tiếp tục
        </p>

        <form class="space-y-4" onSubmit={handleSubmit}>
          <div class="space-y-1.5">
            <label for="email" class="text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              autocomplete="username"
              value={email()}
              onInput={(e) => setEmail(e.currentTarget.value)}
              class="w-full rounded-md border bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              placeholder="admin@example.com"
            />
          </div>

          <div class="space-y-1.5">
            <label for="password" class="text-sm font-medium">
              Mật khẩu
            </label>
            <input
              id="password"
              type="password"
              required
              autocomplete="current-password"
              value={password()}
              onInput={(e) => setPassword(e.currentTarget.value)}
              class="w-full rounded-md border bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              placeholder="••••••••"
            />
          </div>

          <Show when={error()}>
            <p class="text-sm text-destructive">{error()}</p>
          </Show>

          <button
            type="submit"
            disabled={loading()}
            class="w-full rounded-md bg-primary py-2 text-sm font-medium text-primary-foreground transition-opacity disabled:opacity-60"
          >
            {loading() ? "Đang đăng nhập..." : "Đăng nhập"}
          </button>
        </form>
      </div>
    </div>
  );
}