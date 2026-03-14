import db from "../config/db.js";

export const getUserRequestCount = (userId) => {
    return new Promise((resolve, reject) => {
        const query = `
    SELECT COUNT(*) as count
    FROM requests
    WHERE user_id = ?
    AND created_at >= NOW() - INTERVAL 1 MINUTE
    `;

        db.query(query, [userId], (err, result) => {
            if (err) reject(err);
            resolve(result[0].count);
        });
    });
};

export const getIpRequestCount = (ip) => {
    return new Promise((resolve, reject) => {
        const query = `
    SELECT COUNT(*) as count
    FROM requests
    WHERE ip_address = ?
    AND created_at >= NOW() - INTERVAL 1 MINUTE
    `;

        db.query(query, [ip], (err, result) => {
            if (err) reject(err);
            resolve(result[0].count);
        });
    });
};

export const saveRequest = (userId, ip) => {
    return new Promise((resolve, reject) => {
        const query = `
    INSERT INTO requests (user_id, ip_address)
    VALUES (?, ?)
    `;

        db.query(query, [userId, ip], (err, result) => {
            if (err) reject(err);
            resolve(result);
        });
    });
};