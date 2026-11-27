import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#32C3DC] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0',
    {
        variants: {
            variant: {
                default:
                    'bg-[#FF2776] text-white shadow-sm hover:bg-[#E20019] active:scale-[0.99]',
                cyan:
                    'bg-[#32C3DC] text-white shadow-sm hover:bg-[#25ACC4] active:scale-[0.99]',
                navy:
                    'bg-[#323D4A] text-white shadow-sm hover:bg-[#242D38] active:scale-[0.99]',
                white:
                    'bg-white text-[#323D4A] shadow-sm hover:bg-[#F4F9FB] active:scale-[0.99]',
                outline:
                    'border-2 border-[#E2ECF1] bg-white text-[#323D4A] hover:border-[#32C3DC] hover:text-[#323D4A]',
                outlineWhite:
                    'border-2 border-white/70 bg-transparent text-white hover:bg-white/15',
                ghost:
                    'text-[#323D4A] hover:bg-[#F4F9FB]',
            },
            size: {
                default: 'h-11 px-6 py-2.5',
                sm: 'h-9 px-4 text-xs',
                lg: 'h-12 px-7 text-base',
                icon: 'h-10 w-10',
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
        },
    }
)

const Button = React.forwardRef(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : 'button'
        return (
            <Comp
                ref={ref}
                className={cn(buttonVariants({ variant, size, className }))}
                {...props}
            />
        )
    }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
