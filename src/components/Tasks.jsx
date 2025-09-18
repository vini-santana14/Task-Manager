import Button from "./Button"
import AddIcon from "../Assets/icons/add.svg?react"
import TrashIcon from "../Assets/icons/trash.svg?react"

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
    </div>
  )
}

export default Tasks
