import { GenericContainer } from 'testcontainers'
const genericContainer = new GenericContainer('postgres:17')
  .withExposedPorts(5432)
  .withEnvironment({
    POSTGRES_USER: 'postgres',
    POSTGRES_PASSWORD: 'postgres',
    POSTGRES_DB: 'postgres',
  })
console.log('starting container')
await genericContainer.start()
console.log('container started')
