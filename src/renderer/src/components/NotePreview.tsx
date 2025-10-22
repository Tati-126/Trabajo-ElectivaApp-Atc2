import { formatDateFromMs } from '@renderer/utils'
import { ComponentProps } from 'react'
import { twMerge } from 'tailwind-merge'

export type NotePreviewProps = {
  title: string
  content?: string
  lastEditTime: number
  isActive?: boolean
} & ComponentProps<'div'>

export const NotePreview = ({
  title,
  content,
  lastEditTime,
  isActive = false,
  className,
  ...props
}: NotePreviewProps) => {
  const date = formatDateFromMs(lastEditTime)

  return (
    <div
      className={twMerge(
        'cursor-pointer px-4 py-3 rounded-xl transition-all duration-200',
        'bg-slate-800 hover:bg-slate-700 border border-slate-700',
        'shadow-sm hover:shadow',
        isActive && 'ring-2 ring-primary-500 border-transparent',
        className
      )}
      {...props}
    >
      <h3 className={twMerge('mb-1 font-bold truncate text-slate-100')}>
        {title}
      </h3>
      <span className="inline-block w-full mb-2 text-xs font-medium text-slate-300">
        {date}
      </span>
    </div>
  )
}

