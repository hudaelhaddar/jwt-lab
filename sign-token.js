const jwt = require('jsonwebtoken')

// This is the secret key — in production, this would be in an environment variable
const SECRET = 'my-super-secret-key-2024'

// The payload — the data we want to include in the token
const payload = {
  userId: 42,
  email: 'student@gmu.edu',
  role: 'user'
}

// Sign the token — this creates the JWT
const token = jwt.sign(payload, SECRET, { expiresIn: '1h' })

console.log('=== JWT Created ===')
console.log('Token:', token)
console.log()

// Split the token to show the three parts
const parts = token.split('.')
console.log('Header (Base64):', parts[0])
console.log('Payload (Base64):', parts[1])
console.log('Signature:', parts[2])
console.log()

// Decode the payload to show it's just Base64
const decodedPayload = JSON.parse(
  Buffer.from(parts[1], 'base64').toString()
)
console.log('Decoded Payload:', decodedPayload)