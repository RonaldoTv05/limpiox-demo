import * as React from 'react'
import { cn } from '@/lib/utils'

const Input = React.forwardRef(({ className, type = 'text', ...props }, ref) => (
    <input
        type={type}
        ref={ref}
        className={cn(
            'flex h-11 w-full rounded-xl border border-[#D5E3EA] bg-white px-4 py-2 text-sm font-medium text-[#1F2124] placeholder:text-[#7A7A7A] transition-colors focus-visible:border-[#32C3DC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#32C3DC]/25 disabled:cursor-not-allowed disabled:opacity-50',
            className
        )}
        {...props}
    />
))
Input.displayName = 'Input'

const Textarea = React.forwardRef(({ className, ...props }, ref) => (
    <textarea
        ref={ref}
        className={cn(
            'flex min-h-[104px] w-full rounded-xl border border-[#D5E3EA] bg-white px-4 py-3 text-sm font-medium text-[#1F2124] placeholder:text-[#7A7A7A] transition-colors focus-visible:border-[#32C3DC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#32C3DC]/25 disabled:cursor-not-allowed disabled:opacity-50',
            className
        )}
        {...props}
    />
))
Textarea.displayName = 'Textarea'

const Select = React.forwardRef(({ className, children, ...props }, ref) => (
    <select
        ref={ref}
        className={cn(
            'flex h-11 w-full rounded-xl border border-[#D5E3EA] bg-white px-4 py-2 text-sm font-medium text-[#1F2124] transition-colors focus-visible:border-[#32C3DC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#32C3DC]/25 disabled:cursor-not-allowed disabled:opacity-50',
            className
        )}
        {...props}
    >
        {children}
    </select>
))
Select.displayName = 'Select'

export { Input, Textarea, Select }
