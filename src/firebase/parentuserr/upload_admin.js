const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json"); 
const staffData = require("./admin.json"); 

// Initialize Firebase
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

const db = admin.firestore();
const auth = admin.auth();

async function uploadAdmins() {
  console.log(`🚀 Starting upload for ${staffData.length} Admin/Principal accounts...`);

  let successCount = 0;
  let errorCount = 0;

  for (const user of staffData) {
    try {
      // 1. Create Authentication User (Login Credentials)
      const userRecord = await auth.createUser({
        email: user.email,
        password: user.password,
        displayName: user.name,
      });

      // 2. Set the Role in MAIN 'users' collection (REQUIRED for Login Gatekeeper)
      await db.collection("users").doc(userRecord.uid).set({
        email: user.email,
        name: user.name,
        role: user.role, // 'admin' or 'principal'
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });

      // 3. Create SEPARATE Profile Documents based on Role
      if (user.role === 'admin') {
        // Create document in 'admins' collection
        await db.collection("admins").doc(user.email).set({
          name: user.name,
          email: user.email,
          role: "admin",
          permissions: ["all"], // Example of admin-specific data
          phone: "", 
          createdAt: new Date().toISOString()
        });
        console.log(`   -> Created Admin Profile in 'admins' collection`);

      } else if (user.role === 'principal') {
        // Create document in 'principals' collection
        await db.collection("principals").doc(user.email).set({
          name: user.name,
          email: user.email,
          role: "principal",
          qualification: "PhD", // Example of principal-specific data
          message: "Welcome to our school...", 
          createdAt: new Date().toISOString()
        });
        console.log(`   -> Created Principal Profile in 'principals' collection`);
      }

      console.log(`✅ [${user.role.toUpperCase()}] Login Access Created: ${user.email}`);
      successCount++;

    } catch (error) {
      console.error(`❌ Failed: ${user.email} - ${error.message}`);
      errorCount++;
    }
  }

  console.log(`\n🎉 Finished! Success: ${successCount}, Failed: ${errorCount}`);
}

uploadAdmins();