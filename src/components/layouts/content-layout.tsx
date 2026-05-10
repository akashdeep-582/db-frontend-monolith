interface ContentLayoutProps {
  title: string
  children: React.ReactNode
  action?: React.ReactNode
}

export function ContentLayout({ title, children, action }: ContentLayoutProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        {action && <div>{action}</div>}
      </div>
      {children}
    </div>
  )
}
