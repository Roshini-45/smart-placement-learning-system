const mongoose = require("mongoose");

let MongoMemoryServer;
try {
  MongoMemoryServer = require("mongodb-memory-server").MongoMemoryServer;
} catch (e) {
  MongoMemoryServer = null;
}

const connectDB = async () => {
  const envUri = process.env.MONGO_URI;
  const localUri = "mongodb://localhost:27017/smart_learning";
  const connectOptions = {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 10000,
  };

  if (envUri && (envUri.startsWith("mongodb://") || envUri.startsWith("mongodb+srv://"))) {
    try {
      await mongoose.connect(envUri, connectOptions);
      console.log("MongoDB Connected (env MONGO_URI)");
      return;
    } catch (envError) {
      console.warn(
        `Env MongoDB connection failed: ${envError.message}. Falling back to local MongoDB.`
      );
    }
  }

  try {
    await mongoose.connect(localUri, connectOptions);
    console.log("MongoDB Connected (localhost)");
    return;
  } catch (localErr) {
    console.warn("Local MongoDB not available, starting in-memory MongoDB for dev");
  }

  // Fall back to in-memory MongoDB for fast local dev (no Docker required)
  if (!MongoMemoryServer) {
    console.error(
      "mongodb-memory-server is not installed. Run 'npm install' in backend to enable in-memory MongoDB, or start a local/remote MongoDB and set MONGO_URI. Exiting."
    );
    process.exit(1);
  }

  const mongod = await MongoMemoryServer.create();
  const memUri = mongod.getUri();
  await mongoose.connect(memUri, connectOptions);
  console.log("MongoDB Connected (in-memory)");
  // Keep mongod reference alive so it doesn't shut down while the app runs
  process._mongod = mongod;
    console.log("MongoDB Connected (in-memory)");
    // Keep mongod reference alive so it doesn't shut down while the app runs
    process._mongod = mongod;
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};

module.exports = connectDB;