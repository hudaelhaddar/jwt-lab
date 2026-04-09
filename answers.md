# JWT Security Questions

Answer each question in 2-3 sentences. Refer to what you observed in your scripts when possible.

## Question 1
**Why shouldn't you store passwords or credit card numbers in a JWT payload?**

Your answer:
You shouldn’t put passwords or credit cards in a JWT because anyone can decode the payload because it’s only Base64, not really hidden. That means if someone gets your token, they could see all your sensitive info.

## Question 2
**What happens if someone steals your JWT secret key? What's the impact, and what would you need to do?**

Your answer:
If someone gets your JWT secret key, they could make their own tokens and pretend to be any user, even an admin. That would totally break security. The fix would be to change the secret and make all old tokens invalid.

## Question 3
**Why do JWTs have an expiration time (`exp` claim)? What would happen if tokens never expired?**

Your answer:
JWTs have expiration times so a stolen token only works for a limited time. Without expiration, a hacker could use a token forever. Expiration forces people to log in again, which helps keep accounts safer.

## Question 4
**In the tamper demo, you changed `role` from `"user"` to `"admin"` and `jwt.decode()` showed it as admin. But `jwt.verify()` rejected it. Explain why this matters — what would go wrong if a server used `decode()` instead of `verify()`?**

Your answer:
In the tamper demo, jwt.decode() showed the role as admin even though we didn’t have the real token. jwt.verify() caught it because the signature didn’t match. If a server only used decode(), attackers could give themselves admin access, which is super bad.

## Question 5
**Supabase Auth stores the JWT in the browser's `localStorage`. Research one risk of storing tokens in localStorage (hint: think about XSS). What's an alternative storage method that's more secure?**

Your answer:
Putting tokens in localStorage is risky because XSS attacks can steal them — malicious scripts running on the page could grab the token. A safer way is using HTTP only cookies, which JavaScript can’t access directly.