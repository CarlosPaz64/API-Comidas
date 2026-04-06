// domain/events/EventBus.ts

import { DomainEvent } from './DomainEvent';

export interface EventBus {
  publish(event: DomainEvent): void;
  subscribe(
    eventName: string,
    handler: (event: DomainEvent) => void
  ): void;
}