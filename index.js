import { fastify } from 'fastify'

const options = {
  // change this `{}` to `undefined` and suddenly it will work...
  routerOptions: {},
}
const options2 = {
  routerOptions: {},
}

const app1 = fastify(options)
// ...or uncomment SPECIFICALLY THIS CALL TO .ready() and suddenly it will work...
// app1.ready()

// ...or change this `options` to `options2` and suddenly it will work
const app2 = fastify(options)
const response2 = await app2.inject('someurl')
