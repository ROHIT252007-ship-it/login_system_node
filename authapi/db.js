const mysql =require("mysql2/promise");

const db=mysql.createPool({
    host:process.env.DB_HOST|| "localhost",
user:process.env.DB_USERNAME || "root",
password:process.env.DB_PASS || "",
database:process.env.DB_NAME || "login",
});

(async ()=>{
  try {
    const connection =await db.getConnection();
    console.log("success");
    
  } catch (error) {
        console.error("❌ Connection failed:", error.message);
  }
})();

module.exports=db;