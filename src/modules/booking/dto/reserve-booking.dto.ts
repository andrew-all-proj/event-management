import { IsInt, IsString } from 'class-validator'

export class ReserveBookingDto {
  @IsInt()
  event_id: number

  @IsString()
  user_id: string
}
