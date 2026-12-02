import { useEffect, useRef, useState } from 'react'
import { Ellipsis, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem
} from '@/components/ui/dropdown-menu'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog'
import { translate } from '@/i18n/i18n'
import { useAppStore } from '@/store'
import { getWorkspaceMultiplexerLayouts } from '../../../../shared/workspace-multiplexer-collections'

export function WorkspaceMultiplexerSwitcher(): React.JSX.Element {
  const state = useAppStore((s) => s.workspaceMultiplexer)
  const layouts = getWorkspaceMultiplexerLayouts(state)
  const active = layouts.find((item) => item.id === state.activeLayoutId) ?? layouts[0]!
  const activeTabRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    activeTabRef.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [active.id])
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const addLabel = translate('multiplexer.addLayout', 'Add multiplexer')
  const deleteLabel = translate('multiplexer.deleteLayout', 'Delete multiplexer')
  const layoutName = (name: string): string => {
    const number = /^Multiplexer (\d+)$/.exec(name)?.[1]
    return number
      ? translate('multiplexer.layoutName', 'Multiplexer {{value0}}', { value0: number })
      : name
  }
  return (
    <div className="flex min-w-0 items-center gap-1">
      <div className="scrollbar-sleek flex min-w-0 items-center gap-0.5 overflow-x-auto px-0.5">
        {layouts.map((item) => (
          <Button
            key={item.id}
            ref={item.id === active.id ? activeTabRef : undefined}
            variant="ghost"
            size="xs"
            className="max-w-40 shrink-0 aria-pressed:bg-accent aria-pressed:text-accent-foreground"
            aria-pressed={item.id === active.id}
            title={layoutName(item.name)}
            onClick={() => useAppStore.getState().selectWorkspaceMultiplexer(item.id)}
          >
            <span className="truncate">{layoutName(item.name)}</span>
          </Button>
        ))}
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon-xs"
            className="shrink-0"
            aria-label={translate('multiplexer.workspaceActions', 'Workspace actions')}
            data-workspace-multiplexer-switcher=""
          >
            <Ellipsis className="size-3.5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="max-w-xs">
          <DropdownMenuItem
            disabled={layouts.length >= 24}
            onSelect={() => useAppStore.getState().addWorkspaceMultiplexer()}
          >
            <Plus />
            {addLabel}
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setDeletingId(active.id)}>
            <Trash2 />
            {deleteLabel}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Dialog
        open={deletingId !== null}
        onOpenChange={(open) => {
          if (!open) {
            setDeletingId(null)
          }
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{deleteLabel}</DialogTitle>
            <DialogDescription>
              {translate(
                'multiplexer.deleteLayoutDescription',
                'Delete this saved layout? Workspaces and running terminals will not be deleted.'
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setDeletingId(null)}>
              {translate('common.cancel', 'Cancel')}
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (deletingId) {
                  useAppStore.getState().removeWorkspaceMultiplexer(deletingId)
                }
                setDeletingId(null)
              }}
            >
              {deleteLabel}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
