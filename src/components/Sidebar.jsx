import SidebarButton from "./SidebarButton"

const Sidebar = () => {
  return (
    <div class="h-screen w-64 bg-white">
      <div class="space-y-4 px-8 py-6">
        <h1 class="text-xl font-semibold text-[#00ADB5]">Task Manager</h1>
        <p>
          Um simples <br />
          <span class="text-[#00ADB5]">organizador de tarefas</span>
        </p>
      </div>

      <div class="flex flex-col gap-2 p-2">
        <SidebarButton variant="unselected">Início</SidebarButton>
        <SidebarButton variant="selected">Minhas tarefas</SidebarButton>
      </div>
    </div>
  )
}

export default Sidebar
