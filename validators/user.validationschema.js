const  z  = require('zod');



exports.userBodySchema = z.object({
    username: z.string().min(3, 'Username must be at least 3 characters long'),
    email: z.email('Invalid email address'),
    password: z.string().min(6),
})