import { Button } from '@/shared/components/ui/button'
import { notify } from '@/shared/lib/toast'
import { Search } from 'lucide-react'

const HomePage = () => (
  <div className="bg-background flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-4">
    <h1 className="text-foreground text-2xl font-bold">React + Vite Boilerplate</h1>
    <Button onClick={() => notify.success('Welcome!')}>
      <Search className="text-muted-foreground size-4" />
      Get started
    </Button>
  </div>
)

export { HomePage }
