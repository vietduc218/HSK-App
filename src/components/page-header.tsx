type PageHeaderProps = {
    title: string;
    description?: string;
  };
  
  export function PageHeader({ title, description }: PageHeaderProps) {
    return (
      <div className="p-4 md:p-6 border-b bg-card">
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        {description && (
          <p className="text-muted-foreground mt-1">{description}</p>
        )}
      </div>
    );
  }
  