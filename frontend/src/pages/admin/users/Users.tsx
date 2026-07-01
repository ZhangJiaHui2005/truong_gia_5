import { createResource, For, Show } from "solid-js";
import AdminCreateDialog from "../../../components/AdminCreateDialog";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";
import AdminLayout from "../../../layouts/AdminLayout";

// Đi qua Vite proxy ("/api" -> http://localhost:5000)
const API_PREFIX = "/api/admin/users";

interface AdminUser {
  _id: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

async function createUser(values: Record<string, string>) {
  const res = await fetch(`${API_PREFIX}/create`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(values),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || "Không thể tạo thành viên");
  }

  return res.json();
}

async function fetchUsers(): Promise<AdminUser[]> {
  const res = await fetch(`${API_PREFIX}/`, {
    credentials: "include", // gửi kèm cookie admin_token
  });

  if (!res.ok) {
    throw new Error("Không thể tải danh sách người dùng");
  }

  const data = await res.json();
  return data.users as AdminUser[];
}

function formatDate(value: string) {
  return new Date(value).toLocaleString("vi-VN");
}

export default function UsersPage() {
  const [users, { refetch }] = createResource(fetchUsers);

  const handleCreateUser = async (values: Record<string, string>) => {
    await createUser(values);
    await refetch();
  };

  return (
    <AdminLayout>
      <div class="flex flex-col gap-10">
        <div class="flex justify-between items-center">
          <h1 class="text-xl md:text-2xl font-bold">Users Page</h1>
          <AdminCreateDialog
            title="Thành viên"
            fields={[
              { name: "email", label: "Email", type: "email", required: true },
              { name: "password", label: "Mật khẩu", type: "password", required: true },
            ]}
            onSubmit={handleCreateUser}
          />
        </div>

        <div>
          <Table>
            <TableCaption>
              <Show
                when={!users.loading}
                fallback="Đang tải danh sách người dùng..."
              >
                Tổng cộng {users()?.length ?? 0} người dùng
              </Show>
            </TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Email</TableHead>
                <TableHead>Created At</TableHead>
                <TableHead>Updated At</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <Show
                when={!users.error}
                fallback={
                  <TableRow>
                    <TableCell
                      colSpan={3}
                      class="text-center text-destructive"
                    >
                      Có lỗi khi tải dữ liệu
                    </TableCell>
                  </TableRow>
                }
              >
                <For
                  each={users()}
                  fallback={
                    <TableRow>
                      <TableCell
                        colSpan={3}
                        class="text-center text-muted-foreground"
                      >
                        {users.loading ? "Đang tải..." : "Chưa có người dùng nào"}
                      </TableCell>
                    </TableRow>
                  }
                >
                  {(user) => (
                    <TableRow>
                      <TableCell class="font-medium">{user.email}</TableCell>
                      <TableCell>{formatDate(user.createdAt)}</TableCell>
                      <TableCell>{formatDate(user.updatedAt)}</TableCell>
                    </TableRow>
                  )}
                </For>
              </Show>
            </TableBody>
          </Table>
        </div>
      </div>
    </AdminLayout>
  );
}