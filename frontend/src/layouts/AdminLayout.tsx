import { type ParentProps } from "solid-js";
import { SidebarProvider, SidebarTrigger } from "../components/ui/sidebar";
import { AdminSidebar } from "../components/AdminSideBar";

export default function AdminLayout(props: ParentProps) {
    return (
        <SidebarProvider>
            <AdminSidebar />

            <main class="w-full">
                <SidebarTrigger />
                <div class="px-10 py-10 md:px-20">
                    {props.children}
                </div>
            </main>
        </SidebarProvider>
    )
}