const TasksSeparator = ({ title, icon }) => {
  return (
    <div class="flex gap-2 border-b border-solid border-[#F4F4F5] pb-1">
      {icon}
      <p class="text-sm text-[#9A9C9F]">{title}</p>
    </div>
  )
}

export default TasksSeparator
