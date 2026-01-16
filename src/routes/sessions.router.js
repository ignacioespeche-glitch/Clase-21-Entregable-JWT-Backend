import { Router } from 'express'
import User from '../models/User.js'

const router = Router()

// REGISTER
router.post('/register', async (req, res) => {
  const { first_name, last_name, email, password } = req.body

  const userExists = await User.findOne({ email })
  if (userExists) return res.redirect('/register')

  await User.create({
    first_name,
    last_name,
    email,
    password,
    role: 'user'
  })

  res.redirect('/login')
})

// LOGIN
router.post('/login', async (req, res) => {
  const { email, password } = req.body

  // ADMIN HARDCODEADO
  if (email === 'admin@admin.com' && password === 'admin123') {
    req.session.user = {
      name: 'Admin',
      role: 'admin'
    }
    return res.redirect('/products')
  }

  const user = await User.findOne({ email, password })
  if (!user) return res.redirect('/login')

  req.session.user = {
    name: user.first_name,
    role: user.role
  }

  res.redirect('/products')
})

// LOGOUT
router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login')
  })
})

export default router
