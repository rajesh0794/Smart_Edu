const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

async function clearAuthentication() {
  console.log("🔍 Fetching all users to clear Authentication...");

  try {
    // 1. List all users (up to 1000)// 1. List all users (up to 1000)// 1. List all users (up to 1000)
    const listUsersResult = await admin.auth().listUsers(1000);
    const uids = listUsersResult.users.map((user) => user.uid);

    if (uids.length === 0) {
      console.log("ℹ️ No users found in Authentication.");
      return;
    }

    // 2. Delete the users
    const deleteResult = await admin.auth().deleteUsers(uids);
    
    console.log(`✅ Successfully deleted ${deleteResult.successCount} users.`);
    if (deleteResult.failureCount > 0) {
      console.log(`❌ Failed to delete ${deleteResult.failureCount} users.`);
    }

    console.log("\n🚀 Authentication is now clear. You can run upload.js now.");
  } catch (error) {
    console.error("❌ Error clearing users:", error);
  } finally {
    process.exit();
  }
}

clearAuthentication();
