const admin = require("firebase-admin");
const fs = require("fs");
const csv = require("csv-parser");
const serviceAccount = require("./serviceAccountKey.json");
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

const db = admin.firestore();
const auth = admin.auth();

async function uploadFromCSV() {
  const results = [];
  fs.createReadStream("students.csv")
    .pipe(csv({ skipLines: 1 })) 
    .on("data", (data) => results.push(data))
    .on("end", async () => {
      console.log(`🚀 Found ${results.length} students. Starting upload...`);

      let successCount = 0;
      let errorCount = 0;

      for (const row of results) {
        const email = row.parent_email ? row.parent_email.trim() : null;
        const regNo = row.reg_no ? row.reg_no.trim() : null;
        const password = "password123"; //  passwordpassword for all parent accounts 
        const password = "password123"; //  passwordpassword for all parent accounts 
        const password = "password123"; //  passwordpassword for all parent accounts 

        // Validation: Skip if emailemailemailemailemailemailemailemailemailemailemailemailemailemailemailemailemailemail or regNo is missing
        if (!email || !regNo) {
          continue; 
        }

        try {
          // 1. Create Login User (if not exists)
          let userRecord;
          try {
            userRecord = await auth.getUserByEmail(email);
          } catch (e) {
            userRecord = await auth.createUser({
              email: email,
              password: password,
              displayName: row.student_name || "Parent"
            });
          }

          // 2. Link Parent to Student in Firestore
          await db.collection("users").doc(userRecord.uid).set({
            email: email,
            role: "parent",
            studentRegNo: regNo, // This links them to the Google Sheet row
            createdAt: new Date().toISOString()
          });

          console.log(`✅ Linked: ${email} -> ${regNo}`);
          successCount++;

        } catch (error) {
          console.error(`❌ Error for ${email}: ${error.message}`);
          errorCount++;
        }
      }
      console.log(`\n🎉 Finished! Success: ${successCount}, Errors: ${errorCount}`);
    });
}

uploadFromCSV();