import { createEffect, createSignal, For, onMount, Show } from "solid-js";
import { A, useNavigate } from "@solidjs/router";
import {
  LayoutDashboard,
  Tags,
  UtensilsCrossed,
  Users,
  LogOut,
  Moon,
  Sun,
} from "lucide-solid";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "./ui/sidebar";

const items = [
  {
    title: "Dashboard",
    url: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "Category",
    url: "/admin/category",
    icon: Tags,
  },
  {
    title: "Topping",
    url: "/admin/topping",
    icon: Tags,
  },
  {
    title: "Dish",
    url: "/admin/dish",
    icon: UtensilsCrossed,
  },
  {
    title: "User",
    url: "/admin/user",
    icon: Users,
  },
];

export function AdminSidebar() {
  const navigate = useNavigate();
  const [isDark, setIsDark] = createSignal(false);

  const applyTheme = (dark: boolean) => {
    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.setAttribute("data-kb-theme", dark ? "dark" : "light");
    localStorage.setItem("theme", dark ? "dark" : "light");
  };

  onMount(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(savedTheme ? savedTheme === "dark" : prefersDark);
  });

  createEffect(() => {
    document.documentElement.classList.toggle("dark", isDark());
    document.documentElement.setAttribute("data-kb-theme", isDark() ? "dark" : "light");
  });

  async function handleLogout() {
    try {
      await fetch("/api/admin/users/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch (error) {
      console.error("Error occurred while logging out:", error);
    } finally {
      navigate("/admin/login");
    }
  }

  return (
    <Sidebar collapsible="icon">
      {/* --- Header / branding, like "Acme Inc" in the shadcn demo --- */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" as={A} href="/admin">
              <div class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                <UtensilsCrossed class="size-4" />
              </div>
              <div class="flex flex-col gap-0.5 leading-none">
                <span class="font-semibold">Truong Gia 5</span>
                <span class="text-xs text-muted-foreground">Admin Panel</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* --- Nav items with icons --- */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <For each={items}>
                {(item) => (
                  <SidebarMenuItem>
                    <SidebarMenuButton as={A} href={item.url}>
                      <item.icon class="size-4" />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )}
              </For>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* --- Footer with user dropdown, like "shadcn / m@example.com" --- */}
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton class="w-full justify-between" onClick={() => applyTheme(!isDark())}>
              <div class="flex items-center gap-2">
                <Show when={isDark()} fallback={<Sun class="size-4" />}>
                  <Moon class="size-4" />
                </Show>
                <span>{isDark() ? "Dark mode" : "Light mode"}</span>
              </div>
              <span class="text-xs text-muted-foreground">{isDark() ? "On" : "Off"}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton class="w-full flex justify-start hover:text-red-500 hover:bg-red-100" onClick={handleLogout}>
              <LogOut class="size-4" />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
