import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  first_name: String,
  last_name: String,
  email: String,
  password: String,
  role: {
    type: String,
    default: 'user'
  }
})

const User = mongoose.model('User', userSchema)

export default User
