import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm'
import { Event } from '../event/event.entity'

@Entity({ name: 'bookings' })
export class Booking {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ name: 'event_id' })
  event_id: number

  @Column({ name: 'user_id' })
  user_id: string

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date

  @ManyToOne(() => Event, (event) => event.bookings)
  event: Event
}
