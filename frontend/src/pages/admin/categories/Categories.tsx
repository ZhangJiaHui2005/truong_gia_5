import { createResource, For, Show } from "solid-js";
import AdminCreateDialog from "../../../components/AdminCreateDialog";
import AdminDeleteDialog from "../../../components/AdminDeleteDialog";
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
import { TrashIcon } from "lucide-solid";
import { showToast } from "~/components/ui/toast";

const API_PREFIX = "/api/admin/categories";

interface Category {
  _id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

async function createCategory(values: Record<string, string>) {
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
    throw new Error(errorData.message || "Không thể tạo danh mục");
  }

  showToast({
    title: "Thành công",
    description: "Danh mục đã được tạo thành công",
    variant: "success"
  });

  return res.json();
}

async function fetchCategories(): Promise<Category[]> {
  const res = await fetch(`${API_PREFIX}/`, {
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error("Không thể tải danh sách danh mục");
  }

  const data = await res.json();
  return data.categories as Category[];
}

async function deleteCategory(id: string) {
  const res = await fetch(`${API_PREFIX}/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || "Không thể xóa danh mục");
  }

  showToast({
    title: "Đã xóa",
    description: "Danh mục đã được xóa thành công",
    variant: "destructive"
  });

  return res.json();
}

function formatDate(value: string) {
  return new Date(value).toLocaleString("vi-VN");
}

export default function CategoriesPage() {
  const [categories, { refetch }] = createResource(fetchCategories);

  const handleCreateCategory = async (values: Record<string, string>) => {
    await createCategory(values);
    await refetch();
  };

  const handleDeleteCategory = async (id: string) => {
    console.log("Deleting category with ID:", id);
    await deleteCategory(id);
    await refetch();
  };

  return (
    <AdminLayout>
      <div class="flex flex-col gap-10">
        <div class="flex justify-between items-center">
          <h1 class="text-xl md:text-2xl font-bold">Categories Page</h1>
          <AdminCreateDialog
            title="Danh mục"
            fields={[
              { name: "name", label: "Tên danh mục", required: true },
              { name: "description", label: "Mô tả", required: false },
            ]}
            onSubmit={handleCreateCategory}
          />
        </div>

        <div>
          <Table>
            <TableCaption>
              <Show
                when={!categories.loading}
                fallback="Đang tải danh sách danh mục..."
              >
                Tổng cộng {categories()?.length ?? 0} danh mục
              </Show>
            </TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Tên</TableHead>
                <TableHead>Mô tả</TableHead>
                <TableHead>Created At</TableHead>
                <TableHead>Updated At</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <Show
                when={!categories.error}
                fallback={
                  <TableRow>
                    <TableCell colSpan={4} class="text-center text-destructive">
                      Có lỗi khi tải dữ liệu
                    </TableCell>
                  </TableRow>
                }
              >
                <For
                  each={categories()}
                  fallback={
                    <TableRow>
                      <TableCell
                        colSpan={6}
                        class="text-center text-muted-foreground"
                      >
                        {categories.loading ? "Đang tải..." : "Chưa có danh mục nào"}
                      </TableCell>
                    </TableRow>
                  }
                >
                  {(category) => (
                    <TableRow>
                      <TableCell class="font-medium">{category.name}</TableCell>
                      <TableCell>{category.description || "—"}</TableCell>
                      <TableCell>{formatDate(category.createdAt)}</TableCell>
                      <TableCell>{formatDate(category.updatedAt)}</TableCell>
                      <TableCell>
                        <AdminDeleteDialog
                          itemName={category.name}
                          triggerLabel={TrashIcon}
                          description={`Bạn có chắc chắn muốn xóa danh mục "${category.name}"? Hành động này không thể hoàn tác.`}
                          onConfirm={() => handleDeleteCategory(category._id)}
                        />
                      </TableCell>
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
