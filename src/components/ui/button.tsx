import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-[0.9375rem] font-semibold tracking-tight cursor-pointer transition-[background-color,color,border-color,box-shadow,transform] duration-300 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-champagne-deep disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-navy-soft hover:shadow-lift",
        light: "bg-background text-foreground hover:bg-ivory hover:shadow-lift",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background text-foreground hover:border-foreground",
        "outline-light":
          "border border-navy-foreground/35 bg-transparent text-navy-foreground hover:border-navy-foreground hover:bg-navy-foreground/10",
        secondary: "bg-secondary text-secondary-foreground hover:bg-ivory-deep",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6",
        xs: "h-7 gap-1 px-3 text-xs [&_svg]:size-3",
        sm: "h-9 px-4 text-sm",
        lg: "h-13 px-8 text-base",
        icon: "h-11 w-11",
        "icon-xs": "h-6 w-6 [&_svg]:size-3",
        "icon-sm": "h-9 w-9",
        "icon-lg": "h-13 w-13 [&_svg]:size-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
