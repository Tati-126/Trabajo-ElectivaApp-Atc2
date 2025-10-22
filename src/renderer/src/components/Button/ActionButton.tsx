import { ComponentProps } from 'react'
import { twMerge } from 'tailwind-merge'

export type ActionButtonProps = ComponentProps<'button'>

export const ActionButton = ({ className, children, ...props }: ActionButtonProps) => {
  return (
    <button
      className={twMerge(
        'inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg',
        'bg-primary-600 text-white hover:bg-primary-500',
        'dark:bg-primary-600 dark:hover:bg-primary-500',
        'shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 ring-offset-white dark:ring-offset-slate-900',
        'transition-colors duration-200',
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
