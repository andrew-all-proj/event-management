import 'dotenv/config'
import { AppDataSource } from '../../data-source'
import { User } from '../modules/user/user.entity'
import { Event } from '../modules/event/event.entity'
import { UserRoleEnum } from '../types'

async function seed() {
  await AppDataSource.initialize()
  console.log('📦 Database connected')

  const userRepo = AppDataSource.getRepository(User)
  const eventRepo = AppDataSource.getRepository(Event)

  const admin = userRepo.create({
    name: 'Admin',
    email: 'admin@example.com',
    password_hash: await User.hashPassword('admin'),
    role: UserRoleEnum.ADMIN,
  })

  const user = userRepo.create({
    name: 'User',
    email: 'user@example.com',
    password_hash: await User.hashPassword('user123'),
    role: UserRoleEnum.USER,
  })

  await userRepo.save([admin, user])
  console.log('Users seeded')

  const event1 = eventRepo.create({
    name: 'Concert 1',
    total_seats: 50,
  })

  const event2 = eventRepo.create({
    name: 'Concert 2',
    total_seats: 30,
  })

  await eventRepo.save([event1, event2])
  console.log('Events seeded')

  await AppDataSource.destroy()
  console.log('Seeding complete')
}

seed().catch(async (err) => {
  console.error('❌ Seed error:', err)
  await AppDataSource.destroy()
  process.exit(1)
})
