import { cn } from '../../utils/classNames'

export default function PageLayout({ className, children, maxWidth = 'lg' }) {
  const maxW = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    full: 'max-w-full',
  }

  return (
    <div className="min-h-screen bg-bg-primary px-4 py-6 md:px-6 md:py-8">
      <div className={cn('mx-auto', maxW[maxWidth], className)}>
        {children}
      </div>
    </div>
  )
}
