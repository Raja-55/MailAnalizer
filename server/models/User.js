const mongoose = require('mongoose');
const crypto = require('crypto');
require('dotenv').config();

// Configuration for encryption
const ALGORITHM = 'aes-256-cbc';
const KEY = Buffer.from(process.env.ENCRYPTION_KEY); // Must be 32 bytes
const IV_LENGTH = 16; // For AES, this is always 16

// Helper Function: Encrypt
function encrypt(text) {
    if (!text) return text;
    const iv = crypto.randomBytes(IV_LENGTH);
    const cipher = crypto.createCipheriv(ALGORITHM, KEY, iv);
    let encrypted = cipher.update(text);
    encrypted = Buffer.concat([encrypted, cipher.final()]);
    // Store IV with the data so we can decrypt it later
    return iv.toString('hex') + ':' + encrypted.toString('hex');
}

// Helper Function: Decrypt
function decrypt(text) {
    if (!text) return text;
    const textParts = text.split(':');
    const iv = Buffer.from(textParts.shift(), 'hex');
    const encryptedText = Buffer.from(textParts.join(':'), 'hex');
    const decipher = crypto.createDecipheriv(ALGORITHM, KEY, iv);
    let decrypted = decipher.update(encryptedText);
    decrypted = Buffer.concat([decrypted, decipher.final()]);
    return decrypted.toString();
}

const userSchema = new mongoose.Schema({
    googleID: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    name: String,
    photo: String,

    accessToken: {
        type: String,
        required: true,
        set: encrypt, // Encrypt automatically when saving
        get: decrypt  // Decrypt automatically when reading
    },
    refreshToken: {
        type: String,
        required: true,
        set: encrypt,
        get: decrypt
    },
    tokenExpiry: {
        type: Number,
    }
}, { 
    timestamps: true,
    toJSON: { getters: true }, // Ensure getters run when converting to JSON
    toObject: { getters: true } 
});

// Helper method to check if the access token is expired
userSchema.methods.isTokenExpired = function() {
    if (!this.tokenExpiry) return true;
    // Returns true if token expires in less than 5 minutes
    return Date.now() >= (this.tokenExpiry - 300000); 
};

module.exports = mongoose.model("User", userSchema);