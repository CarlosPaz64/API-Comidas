// domain/events/DomainEvent.ts

export interface DomainEvent {
  name: string;
  occurredOn: Date;
  payload: any;
}