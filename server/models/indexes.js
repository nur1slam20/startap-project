// Database indexes for performance optimization
import User from "./User.js";
import Report from "./Report.js";
import Insight from "./Insight.js";
import Sprint from "./Sprint.js";

export async function createIndexes() {
  try {
    // User indexes
    await User.collection.createIndex({ email: 1 }, { unique: true });

    // Report indexes
    await Report.collection.createIndex({ userId: 1, createdAt: -1 });
    await Report.collection.createIndex({ status: 1 });

    // Insight indexes
    await Insight.collection.createIndex({ userId: 1, createdAt: -1 });
    await Insight.collection.createIndex({ sprintId: 1 });
    await Insight.collection.createIndex({ type: 1 });

    // Sprint indexes
    await Sprint.collection.createIndex({ userId: 1, createdAt: -1 });
    await Sprint.collection.createIndex({ status: 1 });

    console.log("✅ Database indexes created");
  } catch (error) {
    console.error("❌ Error creating indexes:", error);
  }
}



