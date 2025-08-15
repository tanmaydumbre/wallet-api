import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
    try {

        // in a real world app you'd like to use userID or ipAddress as your key    
        const {success} = await ratelimit.limit('my-rate-limit');

        if (!success) {
            return res.status(429).json({
                message: "Rate limit exceeded, please try again later."
            });
            
        }
        next();

    } catch (error) {
        console.error('Rate limiter error:', error);
        next(error);        
    }
}

export default rateLimiter;