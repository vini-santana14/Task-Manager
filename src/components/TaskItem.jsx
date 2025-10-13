import CheckIcon from "../assets/icons/check.svg?react"
import LoaderIcon from "../assets/icons/loader.svg?react"
import DetailsIcon from "../assets/icons/details.svg?react"
import TrashIcon from "../assets/icons/trash.svg?react"
import Button from "../components/Button"

const TaskItem = ({ task, handleCheckboxClick, handleDeleteClick }) => {
  const getStatusClasses = () => {
    if (task.status === "done") return "bg-[#00ADB5]/10"
    if (task.status === "in_progress") return "bg-[#FFAA04]/10"
    if (task.status === "not_started") return "bg-[#2B2D42]/10"
  }

  const getCheckboxClasses = () => {
    if (task.status === "done") return "bg-[#00ADB5] border-[#00ADB5]"
    if (task.status === "in_progress") return "bg-[#FFAA04] border-[#FFAA04]"
    if (task.status === "not_started") return "bg-[#2B2D42] border-[#2B2D42]"
  }

  return (
    <div
      className={`flex items-center justify-between gap-2 rounded-lg px-4 py-3 text-sm transition ${getStatusClasses()}`}
    >
      <div className="flex items-center gap-2">
        <label
          className={`relative flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border ${getCheckboxClasses()}`}
        >
          <input
            type="checkbox"
            checked={task.status === "done"}
            readOnly
            className="absolute h-full w-full cursor-pointer opacity-0"
            onChange={() => handleCheckboxClick(task.id)}
          />
          {task.status === "done" && (
            <CheckIcon className="h-3 w-3 text-white" />
          )}
          {task.status === "in_progress" && (
            <LoaderIcon className="animate-spin text-white" />
          )}
        </label>
        <span className="text-[#2B2D42]">{task.title}</span>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" onClick={() => handleDeleteClick(task.id)}>
          <TrashIcon className="text-[#9A9C9F]" />
        </Button>
        <a href="#" className="transition hover:opacity-75">
          <DetailsIcon />
        </a>
      </div>
    </div>
  )
}

export default TaskItem
