import { ComponentProps, forwardRef } from 'react'
import { twMerge } from 'tailwind-merge'

export const RootLayout = ({ children, className, ...props }: ComponentProps<'main'>) => {
  return (
    <main
      className={twMerge(
        'flex h-screen w-full text-slate-100 pt-8',
        "bg-[radial-gradient(circle_at_20%_20%,#0b1220,transparent_50%),radial-gradient(circle_at_80%_0%,#1a2a4a,transparent_40%),#0b0f19]",
        className
      )}
      {...props}
    >
      {children}
    </main>
  )
}

export const Sidebar = ({ className, children, ...props }: ComponentProps<'aside'>) => {
  return (
    <aside
      className={twMerge(
        'w-[260px] h-full overflow-auto',
        'bg-slate-900 border-r border-slate-800',
        className
      )}
      {...props}
    >
      {children}
    </aside>
  )
}

export const Content = forwardRef<HTMLDivElement, ComponentProps<'div'>>(
  ({ children, className, ...props }, ref) => (
    <div
      ref={ref}
      className={twMerge(
        'flex-1 overflow-auto',
        'bg-slate-950',
        'border-l border-slate-800',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
)

Content.displayName = 'Content'
