
import { getIpRequestCount, getUserRequestCount, saveRequest } from "../model/requestmodel.js";
import getClientIp from "../utlis/getIp.js";


const rateLimiter = async (req, res, next) => {
    try {
        const userId = req.headers.userid;
        const ip = getClientIp(req);

        if (!userId) {
            return res.status(400).json({
                message: "userId header required"
            });
        }

        const userCount = await getUserRequestCount(userId);

        if (userCount >= 5) {
            return res.status(429).json({
                message: "User rate limit exceeded (5/min)"
            });
        }

        const ipCount = await getIpRequestCount(ip);

        if (ipCount >= 20) {
            return res.status(429).json({
                message: "IP rate limit exceeded (20/min)"
            });
        }

        await saveRequest(userId, ip);

        next();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export default rateLimiter;