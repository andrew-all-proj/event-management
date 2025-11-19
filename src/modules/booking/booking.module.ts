import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { Booking } from './booking.entity'
import { Event } from '../event/event.entity'
import { BookingController } from './booking.controller'
import { BookingService } from './booking.service'

@Module({
  imports: [TypeOrmModule.forFeature([Booking, Event])],
  controllers: [BookingController],
  providers: [BookingService],
})
export class BookingModule {}
