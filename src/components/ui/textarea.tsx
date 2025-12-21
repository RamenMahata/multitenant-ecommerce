import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Renders a styled textarea element that accepts and forwards standard textarea props.
 *
 * The component applies a default set of utility classes for appearance, accessibility, and responsive text sizing,
 * and merges any additional classes provided via `className`.
 *
 * @param className - Additional CSS class names to merge with the component's default classes.
 * @param props - All other native textarea props which are forwarded to the underlying element.
 * @returns The rendered textarea element with merged classes and forwarded props.
 */
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        //Modified
        "md:text-base",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }