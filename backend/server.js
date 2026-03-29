import dotenv from "dotenv";
dotenv.config();

import app from "./src/app.js";
import connectToDb from "./src/config/database.js";
import dns from "dns"
dns.setServers(["0.0.0.0","8.8.8.8"])
 
connectToDb();











app.listen(3000, () => {
  console.log("server is running on prot 3000");
});
