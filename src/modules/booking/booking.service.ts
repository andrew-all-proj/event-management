import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Booking } from './booking.entity'
import { Event } from '../event/event.entity'
import { ReserveBookingDto } from './dto/reserve-booking.dto'

@Injectable()
export class BookingService {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepo: Repository<Booking>,
    @InjectRepository(Event)
    private readonly eventRepo: Repository<Event>,
  ) {}

  async reserve({ event_id, user_id }: ReserveBookingDto) {
    const event = await this.eventRepo.findOne({
      where: { id: event_id },
      relations: ['bookings'],
    })

    if (!event) {
      throw new NotFoundException('Event not found')
    }

    const existing = await this.bookingRepo.findOne({
      where: { event_id, user_id },
    })

    if (existing) {
      throw new BadRequestException('You already booked this event')
    }

    if (event.bookings.length >= event.total_seats) {
      throw new BadRequestException('No seats available')
    }

    const booking = this.bookingRepo.create({ event_id, user_id })
    return this.bookingRepo.save(booking)
  }
}
