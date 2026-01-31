const AboutPage = () => (
  <div className="bg-background flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-4 px-4">
    <h1 className="text-foreground text-2xl font-bold">About</h1>
    <p className="text-muted-foreground max-w-lg text-center">
      This is a React + Vite boilerplate with TypeScript, Tailwind CSS, shadcn/ui, TanStack Query,
      and React Router. Built for fast development and scalable architecture.
    </p>
  </div>
)

export { AboutPage }
