import admin from 'firebase-admin';
import fs from "fs";
import path from "path";

let serviceAccount: admin.ServiceAccount;

//const keyPath = path.join(__dirname, "../../../firebase-service-account.json");
//serviceAccount = JSON.parse(fs.readFileSync(keyPath, "utf8"));

//if (!admin.apps.length) {
//  admin.initializeApp({
//    credential: admin.credential.cert(serviceAccount),
//  });
//}

const firebaseAdmin = admin;
export default firebaseAdmin;