import { For } from "solid-js";
import { A } from "@solidjs/router";
import {
  LayoutDashboard,
  Tags,
  UtensilsCrossed,
  Users,
  ChevronsUpDown,
  LogOut,
  Settings,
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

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
            <DropdownMenu placement="top">
              <DropdownMenuTrigger as={SidebarMenuButton} size="lg">
                <div class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-accent">
                  <span class="text-xs font-medium">TG</span>
                </div>
                <div class="flex flex-col gap-0.5 leading-none text-left">
                  <span class="font-medium">Truong Gia</span>
                  <span class="text-xs text-muted-foreground">
                    admin@example.com
                  </span>
                </div>
                <ChevronsUpDown class="ml-auto size-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent class="w-[--kb-popper-anchor-width]">
                <DropdownMenuItem as={A} href="/admin/settings">
                  <Settings class="mr-2 size-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onSelect={() => {
                    // TODO: wire up your real logout logic
                  }}
                >
                  <LogOut class="mr-2 size-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
