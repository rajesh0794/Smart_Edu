const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");
const usersData = require("./parents.json");

// Initialize Firebase Admin
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

const db = admin.firestore();
const auth = admin.auth();

async function bulkUpload() {
  console.log(`🚀 Starting upload for ${usersData.length} records...`);

  let successCount = 0;
  let errorCount = 0;

  for (const user of usersData) {
    try {
      // 1. Create Authentication User
      // Password is DOB without hyphens (e.g., 15082009)
      const userPassword = user.dob.replace(/-/g, ""); 
      
      const userRecord = await auth.createUser({
        email: user.email,
        password: userPassword,
        displayName: user.name,
      });

      // 2. Set 'users' collection (Used for Login/Roles)
      await db.collection("users").doc(userRecord.uid).set({
        uid: userRecord.uid,
        email: user.email,
        name: user.name,
        role: "parent", // Crucial for your dashboard routing
        createdAt: admin.firestore.FieldValue.serverTimestamp()
      });

      // 3. Set 'students' collection (Used for Profile data)
      // Using email as ID to match your existing logic
      await db.collection("students").doc(user.email).set({
        name: user.name,
        email: user.email,
        class: user.std,
        dob: user.dob,
        classIncharge: user.incharge,
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      });

      console.log(`✅ Added: ${user.email}`);
      successCount++;

    } catch (error) {
      console.error(`❌ Failed: ${user.email} - ${error.message}`);
      errorCount++;
    }
  }

  console.log(`\n🎉 Process Finished!`);
  console.log(`Success: ${successCount}`);
  console.log(`Failed: ${errorCount}`);
  process.exit();
}

bulkUpload();
