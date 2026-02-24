import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils"; // utility to merge classNames

// Define button styles using CVA (class variance authority)
// This helps manage variants like size, color, etc.

const buttonVariants = cva(
  // Base styles (applies to all buttons)
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",

  {
    // Variants (different styles)
    variants: {
      variant: {
        default:
          "bg-blue-600 text-white hover:bg-blue-700",

        destructive:
          "bg-red-600 text-white hover:bg-red-700",

        outline:
          "border border-gray-300 bg-white hover:bg-gray-100",

        secondary:
          "bg-gray-200 text-black hover:bg-gray-300",

        ghost:
          "hover:bg-gray-100",

        link:
          "text-blue-600 underline-offset-4 hover:underline",

        icon:
          "bg-transparent px-0 [&_svg]:size-6",
      },

      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 px-3",
        lg: "h-11 px-8",
        icon: "h-10 w-10",
        onlyIcon: "p-0",
      },
    },

    // Default styles
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

// Button Props
// Extends normal button props + variant props

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean; // allows using other elements like Link
}

// Button Component


const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";

    return (
    // If asChild is true : use Slot (Radix)
    // Otherwise use normal button
      <Comp
        ref={ref}
        className={cn(
          buttonVariants({ variant, size }),
          className
        )}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };