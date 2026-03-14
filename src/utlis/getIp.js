const getClientIp = (req) => {
    return (
        req.headers["x-forwarded-for"] ||
        req.ip ||
        req.socket.remoteAddress
    );
};

export default getClientIp;