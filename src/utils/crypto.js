import CryptoJS from 'crypto-js'

// 密钥（实际项目中应该从环境变量获取）
const SECRET_KEY = 'your-secret-key-2024-stylehub'

// 加密密码
export function encryptPassword(password) {
    return CryptoJS.AES.encrypt(password, SECRET_KEY).toString()
}

// 解密密码（一般用于验证，不建议频繁解密）
export function decryptPassword(encryptedPassword) {
    const bytes = CryptoJS.AES.decrypt(encryptedPassword, SECRET_KEY)
    return bytes.toString(CryptoJS.enc.Utf8)
}

// MD5加密（更简单，不可逆，适合密码存储）
export function md5Encrypt(password) {
    return CryptoJS.MD5(password + SECRET_KEY).toString()
}

// 生成token
export function generateToken(userId, username) {
    const payload = {
        userId,
        username,
        timestamp: Date.now(),
        expire: Date.now() + 7 * 24 * 60 * 60 * 1000 // 7天过期
    }
    return CryptoJS.AES.encrypt(JSON.stringify(payload), SECRET_KEY).toString()
}

// 验证token
export function verifyToken(token) {
    try {
        const bytes = CryptoJS.AES.decrypt(token, SECRET_KEY)
        const payload = JSON.parse(bytes.toString(CryptoJS.enc.Utf8))

        // 检查是否过期
        if (payload.expire < Date.now()) {
            return null
        }

        return payload
    } catch (error) {
        return null
    }
}