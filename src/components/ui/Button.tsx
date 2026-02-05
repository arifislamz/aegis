"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
// import { motion, HTMLMotionProps } from "framer-motion"; // Unused
import { cn } from "@/lib/utils";

const buttonVariants = cva(
    "inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 tracking-wider uppercase",
    {
        variants: {
            variant: {
                default:
                    "bg-accent text-white shadow-md hover:bg-accent-light rounded-full", // Pill shape as per PRD
                secondary:
                    "bg-transparent border border-gunmetal text-offwhite hover:bg-slate/50 rounded-sm", // Outlined
                ghost: "hover:bg-accent/10 hover:text-accent-light",
                link: "text-primary underline-offset-4 hover:underline",
            },
            size: {
                default: "h-10 px-8 py-2",
                sm: "h-8 rounded-md px-4 text-xs",
                lg: "h-12 rounded-full px-10 text-base",
                icon: "h-9 w-9",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
);

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}

// Wrap with motion for hover effects
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : "button";

        // While hover animations are best done with motion, for simple button component compatibility
        // with asChild (Slot), we'll keep it simple CSS transition unless we strictly need motion.
        // However, PRD asked for "hover lifts (translateY -2px)".
        // We can add `hover:-translate-y-[2px] transition-transform duration-300` class.

        return (
            <Comp
                className={cn(buttonVariants({ variant, size, className }), "hover:-translate-y-[2px] transition-all duration-300")}
                ref={ref}
                {...props}
            />
        );
    }
);
Button.displayName = "Button";

export { Button, buttonVariants };
