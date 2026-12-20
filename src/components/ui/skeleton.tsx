import { cn } from "cn"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn("skeleton-placeholder rounded-sm", className)}
      {...props}
    />
  )
}

export { Skeleton }
