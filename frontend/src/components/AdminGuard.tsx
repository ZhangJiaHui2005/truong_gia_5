import { Show, createResource } from "solid-js";
import type { JSX } from "solid-js";
import { Navigate } from "@solidjs/router";

// Dùng path tương đối, đi qua Vite proxy ("/api" -> http://localhost:5000) trong vite.config.ts
const API_PREFIX = "/api/admin/users";

async function fetchAuthStatus() {
  try {
    const res = await fetch(`${API_PREFIX}/me`, {
      credentials: "include", // gửi kèm cookie httpOnly để backend verify
    });

    if (!res.ok) return null;

    const data = await res.json();
    return data.admin;
  } catch (error) {
    // Lỗi mạng, CORS, backend chưa chạy... -> coi như chưa đăng nhập
    console.error("Không thể kiểm tra trạng thái đăng nhập:", error);
    return null;
  }
}

// Bọc component nào cần đăng nhập mới xem được bằng <AdminGuard>...</AdminGuard>
export default function AdminGuard(props: { children: JSX.Element }) {
  const [admin] = createResource(fetchAuthStatus);

  return (
    <Show
      when={!admin.loading}
      fallback={
        <div class="flex min-h-screen items-center justify-center text-sm text-muted-foreground">
          Đang kiểm tra đăng nhập...
        </div>
      }
    >
      <Show when={admin()} fallback={<Navigate href="/admin/login" />}>
        {props.children}
      </Show>
    </Show>
  );
}