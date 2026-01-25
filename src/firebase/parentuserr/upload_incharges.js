const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json"); 
const staffData = require("./incharges.json"); 

// Initialize Firebase (only if not already active)
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

const db = admin.firestore();
const auth = admin.auth();

async function uploadStaff() {
  console.log(`🚀 Starting upload for ${staffData.length} teachers...`);

  let successCount = 0;
  let errorCount = 0;

  for (const user of staffData) {
    try {
      // 1. Create Authentication User
      const userRecord = await auth.createUser({
        email: user.email,
        password: user.password,
        displayName: user.name,
      });

      // 2. Set the Role in 'users' collection
      await db.collection("users").doc(userRecord.uid).set({
        email: user.email,
        name: user.name,
        role: user.role, // 'teacher'
        classAssigned: user.std || "Not Assigned", // Saves "1st", "2nd", etc.
        subjectTaught: user.Subject || "Not Assigned", // Added the subject here
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });

      // 3. Create specific Teacher Profile in 'teachers' collection
      await db.collection("teachers").doc(user.email).set({
        name: user.name,
        email: user.email,
        classIncharge: user.std, // "1st", "10th"
        subject: user.Subject, // Updated to use the dynamic subject from JSON
        joinedAt: new Date().toISOString()
      });

      console.log(`✅ [${user.std}] Created: ${user.name} (${user.Subject})`);
      successCount++;

    } catch (error) {
      console.error(`❌ Failed: ${user.email} - ${error.message}`);
      errorCount++;
    }
  }

  console.log(`\n🎉 Finished! Success: ${successCount}, Failed: ${errorCount}`);
}

uploadStaff();