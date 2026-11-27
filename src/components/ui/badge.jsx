import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
    'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold tracking-wide transition-colors',
    {
        variants: {
            variant: {
                default: 'border-transparent bg-[#FF2776]/10 text-[#E20019]',
                cyan: 'border-[#32C3DC]/30 bg-[#32C3DC]/12 text-[#0D7D92]',
                navy: 'border-transparent bg-[#323D4A] text-white',
                solidMagenta: 'border-transparent bg-[#FF2776] text-white',
                outline: 'border-[#D5E3EA] bg-white text-[#54595F]',
            },
        },
        defaultVariants: {
            variant: 'default',
        },
    }
)

export function Badge({ className, variant, ...props }) {
    return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}
