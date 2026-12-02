import { Play } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import {
  getTerminalQuickCommandBody,
  isTerminalAgentQuickCommand
} from '../../../../shared/terminal-quick-commands'
import { getAgentLabel } from '@/lib/agent-catalog'
import { cn } from '@/lib/utils'
import { translate } from '@/i18n/i18n'
import type { HostedTerminalQuickCommand } from '@/hooks/use-terminal-quick-command-hosts'

export function TabBarRunQuickCommandButton({
  mostRecent,
  onRun,
  className
}: {
  mostRecent: HostedTerminalQuickCommand | null
  onRun: (entry: HostedTerminalQuickCommand) => void
  className: string
}): React.JSX.Element {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={() => mostRecent && onRun(mostRecent)}
          disabled={!mostRecent}
          className={cn(className, 'gap-1.5 rounded-l-md rounded-r-none px-1.5')}
          aria-label={
            mostRecent
              ? translate(
                  'auto.components.tab.bar.TabBarQuickCommandsButton.b775303755',
                  'Run quick command: {{value0}}',
                  { value0: mostRecent.command.label }
                )
              : translate(
                  'auto.components.tab.bar.TabBarQuickCommandsButton.85482c57bc',
                  'Run quick command'
                )
          }
        >
          <Play className="size-3 shrink-0" fill="currentColor" strokeWidth={0} />
          <span className="max-w-[160px] truncate text-[12px] font-medium">
            {mostRecent?.command.label ??
              translate('auto.components.tab.bar.TabBarQuickCommandsButton.7b1c9d6ae1', 'Run')}
          </span>
        </button>
      </TooltipTrigger>
      <TooltipContent side="bottom" sideOffset={6}>
        {mostRecent
          ? isTerminalAgentQuickCommand(mostRecent.command)
            ? translate(
                'auto.components.tab.bar.TabBarQuickCommandsButton.77ac113df0',
                'Start {{value0}}: {{value1}}',
                {
                  value0: getAgentLabel(mostRecent.command.agent),
                  value1: getTerminalQuickCommandBody(mostRecent.command)
                }
              )
            : translate(
                'auto.components.tab.bar.TabBarQuickCommandsButton.37e1bb90ce',
                'Run: {{value0}}',
                { value0: getTerminalQuickCommandBody(mostRecent.command) }
              )
          : translate(
              'auto.components.tab.bar.TabBarQuickCommandsButton.85482c57bc',
              'Run quick command'
            )}
      </TooltipContent>
    </Tooltip>
  )
}
