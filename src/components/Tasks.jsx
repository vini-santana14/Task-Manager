import Button from "./Button"
import AddIcon from "../assets/icons/add.svg?react"
import TrashIcon from "../assets/icons/trash.svg?react"
import SunIcon from "../assets/icons/sun.svg?react"
import CloudSun from "../assets/icons/cloud-sun.svg?react"
import MoonIcon from "../assets/icons/moon.svg?react"
import TasksSeparator from "./TasksSeparator"

const Tasks = () => {
  return (
    <div class="w-full px-8 py-16">
      <div class="flex w-full justify-between">
        <div>
          <span class="text-xs font-semibold text-[#00ADB5]">
            Minhas Tarefas
          </span>
          <h2 class="text-xl font-semibold">Minhas Tarefas</h2>
        </div>

        <div class="flex items-center gap-3">
          <Button variant="ghost">
            Limpar tarefas
            <TrashIcon />
          </Button>
          <Button variant="primary">
            Adicionar tarefa
            <AddIcon />
          </Button>
        </div>
      </div>

      <div class="rounded-xl bg-white p-6">
        <div class="space-y-3">
          <TasksSeparator title="Manhã" icon={<SunIcon />} />
        </div>

        <div class="my-6 space-y-3">
          <TasksSeparator title="Tarde" icon={<CloudSun />} />
        </div>

        <div class="space-y-3">
          <TasksSeparator title="Noite" icon={<MoonIcon />} />
        </div>
      </div>
    </div>
  )
}

export default Tasks
