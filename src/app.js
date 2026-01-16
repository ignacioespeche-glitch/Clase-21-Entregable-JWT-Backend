import express from 'express'
import mongoose from 'mongoose'
import cookieParser from 'cookie-parser'
import session from 'express-session'
import MongoStore from 'connect-mongo'
import handlebars from 'express-handlebars'

import viewsRouter from './routes/views.router.js'
import sessionsRouter from './routes/sessions.router.js'

const app = express()

const MONGO_URL = 'mongodb+srv://coder:omYtWMhfGLjd9pNf@cluster0.exmsvzw.mongodb.net/?appName=Cluster0'

// Mongo
mongoose.connect(MONGO_URL)
  .then(() => console.log('Mongo conectado'))
  .catch(err => console.log(err))

// Middlewares
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser('secreto123'))

app.use(
  session({
    store: MongoStore.create({
      mongoUrl: MONGO_URL,
      ttl: 100
    }),
    secret: 'sessionSecret',
    resave: false,
    saveUninitialized: false
  })
)

// Handlebars
app.engine('handlebars', handlebars.engine())
app.set('views', './src/views')
app.set('view engine', 'handlebars')

// Routes
app.use('/', viewsRouter)
app.use('/api/sessions', sessionsRouter)

// Server
app.listen(8080, () => {
  console.log('Servidor escuchando en puerto 8080')
})
