// infrastructure/events/SimpleEventBus.ts

import { EventBus } from '../../domain/events/EventBus';
import { DomainEvent } from '../../domain/events/DomainEvent';

export class SimpleEventBus implements EventBus {
  private handlers: Record<string, Array<(event: DomainEvent) => void>> = {};

  publish(event: DomainEvent): void {
    const listeners = this.handlers[event.name] || [];
    listeners.forEach(handler => handler(event));
  }

  subscribe(
    eventName: string,
    handler: (event: DomainEvent) => void
  ): void {
    if (!this.handlers[eventName]) {
      this.handlers[eventName] = [];
    }
    this.handlers[eventName].push(handler);
  }
}