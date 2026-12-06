const { JWT_SECRET, MONGODB_URI } = process.env;

if (!JWT_SECRET || Buffer.byteLength(JWT_SECRET) < 32) {
    throw new Error('Set JWT_SECRET to a locally generated value of at least 32 bytes.');
}
if (!MONGODB_URI) {
    throw new Error('Set MONGODB_URI before starting the server.');
}

module.exports = { mongoURI: MONGODB_URI, secret: JWT_SECRET };
