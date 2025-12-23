const db=require("../db");
const bcrypt = require('bcrypt');

exports.createUser = async (name,email,phone,password) => {
    bcrypt.genSalt(10, function(err, salt) {
    bcrypt.hash(password, salt, function(err, hash) {
        if(err){
            throw err;
        }
        const sql="INSERT INTO ltable (name,email,phone,password) VALUES (?,?,?,?)";
        db.execute(sql,[name,email,phone,hash])
        .then(([result])=>{
            return result;
        })
        .catch((err)=>{
            throw err;
        });
    });
});

}
exports.findUserByEmail = async (email) => {
    const sql="SELECT * FROM ltable WHERE email=?";
    const [rows]=await db.execute(sql,[email]);
    return rows[0];
}

