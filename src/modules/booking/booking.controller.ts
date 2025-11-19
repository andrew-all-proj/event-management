import { Body, Controller, Post } from '@nestjs/common'
import { BookingService } from './booking.service'
import { ReserveBookingDto } from './dto/reserve-booking.dto'

@Controller('api/bookings')
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Post('reserve')
  reserve(@Body() dto: ReserveBookingDto) {
    return this.bookingService.reserve(dto)
  }
}
