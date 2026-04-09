const jwt = require('jsonwebtoken')

const SECRET = 'my-super-secret-key-2024'

// Create a token that expires in 5 seconds
const token = jwt.sign(
  { userId: 42, email: 'student@gmu.edu' },
  SECRET,
  { expiresIn: '5s' }  // 5 seconds!
)

console.log('Token created with 5-second expiration')
console.log()

// Verify immediately — should work
try {
  const decoded = jwt.verify(token, SECRET)
  console.log('✅ Immediate check: Token is VALID')
  console.log('   Expires at:', new Date(decoded.exp * 1000).toLocaleTimeString())
} catch (err) {
  console.log('❌ Immediate check failed:', err.message)
}

// Wait 6 seconds, then try again
console.log()
console.log('Waiting 6 seconds...')

setTimeout(() => {
  try {
    jwt.verify(token, SECRET)
    console.log('✅ After 6s: Token is VALID')
  } catch (err) {
    console.log('❌ After 6s: Token EXPIRED!')
    console.log('   Error:', err.message)
  }
}, 6000)