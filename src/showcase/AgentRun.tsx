import { PaperPlaneTilt } from "@phosphor-icons/react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import {
  InputGroup,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Marker, MarkerContent } from "@/components/ui/marker"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageGroup,
} from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import { Spinner } from "@/components/ui/spinner"

/*
 * AgentRun — an agent conversation demo. A live run card with a
 * scrolling message thread, status markers and a composer row.
 */

function AgentRun() {
  return (
    <div className="flex h-[560px] flex-col overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]">
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback>AX</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-normal text-foreground">Apex-09</p>
            <p className="font-dotmatrix text-xs text-muted-foreground">
              RUN #2048
            </p>
          </div>
        </div>
        <Badge className="bg-brand/10 font-dotmatrix text-brand">
          LIVE
        </Badge>
      </div>

      <MessageScrollerProvider>
        <MessageScroller className="min-h-0 flex-1">
          <MessageScrollerViewport>
          <MessageScrollerContent>
            <MessageScrollerItem>
              <MessageGroup>
                <Message align="end">
                  <MessageContent>
                    <Bubble variant="default" align="end">
                      <BubbleContent>
                        Show me the outage pattern for the last hour, then
                        draft a runbook.
                      </BubbleContent>
                    </Bubble>
                  </MessageContent>
                </Message>
              </MessageGroup>
            </MessageScrollerItem>

            <MessageScrollerItem>
              <Marker variant="separator">
                <MarkerContent className="font-dotmatrix text-xs">
                  08:41:32 / ROUND 01
                </MarkerContent>
              </Marker>
            </MessageScrollerItem>

            <MessageScrollerItem>
              <MessageGroup>
                <Message align="start">
                  <MessageAvatar>
                    <Avatar>
                      <AvatarFallback>AX</AvatarFallback>
                    </Avatar>
                  </MessageAvatar>
                  <MessageContent>
                    <Bubble variant="outline">
                      <BubbleContent>
                        On it. Pulling the outage window, cross-checking relay
                        state against the vector store, then drafting the
                        runbook.
                        <span className="animate-pulse">▍</span>
                      </BubbleContent>
                    </Bubble>
                  </MessageContent>
                </Message>
              </MessageGroup>
            </MessageScrollerItem>

            <MessageScrollerItem>
              <Marker role="status">
                <Spinner className="size-3.5" />
                <MarkerContent>Thinking…</MarkerContent>
              </Marker>
            </MessageScrollerItem>

            <MessageScrollerItem>
              <Marker>
                <MarkerContent className="shimmer">
                  Synthesizing response
                </MarkerContent>
              </Marker>
            </MessageScrollerItem>

            <MessageScrollerItem>
              <MessageGroup>
                <Message align="start">
                  <MessageAvatar>
                    <Avatar>
                      <AvatarFallback>AX</AvatarFallback>
                    </Avatar>
                  </MessageAvatar>
                  <MessageContent>
                    <Bubble variant="outline">
                      <BubbleContent>
                        Done. Three anomalous relays, root cause points to a
                        firmware skew on RELAY-0420. The runbook is drafted
                        and staged for review.
                      </BubbleContent>
                    </Bubble>
                  </MessageContent>
                </Message>
              </MessageGroup>
            </MessageScrollerItem>
          </MessageScrollerContent>
        </MessageScrollerViewport>
        </MessageScroller>
      </MessageScrollerProvider>

      <div className="p-3">
        <InputGroup className="rounded-xl bg-muted/60 pl-3 pr-1.5">
          <InputGroupInput
            placeholder="Message the agent…"
            className="bg-transparent"
          />
          <InputGroupButton
            size="icon-sm"
            variant="secondary"
            aria-label="Send message"
          >
            <PaperPlaneTilt size={16} weight="light" />
          </InputGroupButton>
        </InputGroup>
      </div>
    </div>
  )
}

export { AgentRun }
