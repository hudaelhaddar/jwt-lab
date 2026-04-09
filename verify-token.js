const jwt = require('jsonwebtoken')

const SECRET = 'my-super-secret-key-2024'

// First, create a token (simulating what happens at login)
const token = jwt.sign(
  { userId: 42, email: 'student@gmu.edu', role: 'user' },
  SECRET,
  { expiresIn: '1h' }
)

console.log('Token created. Now verifying...')
console.log()

// Verify with the CORRECT secret
try {
  const decoded = jwt.verify(token, SECRET)
  console.log('✅ Token is VALID')
  console.log('Decoded:', decoded)
  console.log('User ID:', decoded.userId)
  console.log('Email:', decoded.email)
  console.log('Role:', decoded.role)
} catch (err) {
  console.log('❌ Token INVALID:', err.message)
}

console.log()

// Try verifying with a WRONG secret
try {
  const decoded = jwt.verify(token, 'wrong-secret')
  console.log('✅ Token is VALID')
} catch (err) {
  console.log('❌ Wrong secret:', err.message)
}

console.log()

// Decode WITHOUT verifying (anyone can do tshis — no secret needed)
const noVerify = jwt.decode(token)
console.log('Decoded without verification:', noVerify)
console.log('⚠️  jwt.decode() does NOT check the signature!')