import { Router } from 'express'

const router = Router()

router.get('/', (req, res) => {
  res.redirect('/login')
})

router.get('/login', (req, res) => {
  res.render('login')
})

router.get('/register', (req, res) => {
  res.render('register')
})

router.get('/products', (req, res) => {
  if (!req.session.user) {
    return res.redirect('/login')
  }

  res.render('products', {
    user: req.session.user
  })
})

export default router
