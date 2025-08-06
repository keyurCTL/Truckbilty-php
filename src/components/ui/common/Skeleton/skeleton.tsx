import { cn } from "../../../../lib/utils"

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-[var(--tw-gray-300)]", className)}
      {...props}
    />
  )
}

export default Skeleton
