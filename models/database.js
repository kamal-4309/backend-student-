const db = require('../db'); 

// for student form
exports.findByEmail = async (email)=>{
    const [rows] = await db.query("select * from student_accounts where email =?",[email]);
        return rows[0]
    

}
// for admin
exports.adminfindByEmail = async (email)=>{
    const[data] = await db.query("select * from admin_account where email= ?",[email])
    return data[0]
}

// for studentportal
exports.studentfindByEmail = async (email)=>{
    const[data] = await db.query("select * from student_info where email =?",[email])
    return data [0]
}

// form
exports.formsubmit = async (first_name,last_name,age,dob,parent_name,email,contact,gender,course,degree, photo) => {
  // count  degree
  const [rows] = await db.query(
    "SELECT COUNT(*) AS count FROM student_info WHERE degree = ?",
    [degree]
  );

  const count = rows[0].count + 1; 
  const number = String(count).padStart(3, '0'); 

  // create password
  const password = `mcc_${degree.toLowerCase()}_${number}`;

  // insert data
  const [result] = await db.query(
    `INSERT INTO student_info 
     (first_name,last_name,age,dob,parent_name,email,contact,gender,course,degree,photo_path,password)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
    [first_name,last_name,age,dob,parent_name,email,contact,gender,course,degree, photo, password]
  );

  return { result }; 
};


// for studentporataldashboard

exports.studentfindById = async (id) => {
  const [rows] = await db.query(
    "SELECT first_name, last_name, email, photo_path, course, degree,age,contact FROM student_info WHERE id = ?",
    [id]
  );
  return rows[0]; 
};

// options
exports.getgender = async ()=>{
    const [rows] = await db.query("select id,gender from gender_options")
    return rows
}

exports.getcourse = async ()=>{
    const [rows]= await db.query("select id,course_name from course_options")
    return rows
}

exports.getdegree = async()=>{
    const [rows]= await db.query("select id,degree_name from degree_options")
    return rows
}
exports.getalldata = async() =>{
    const [data] = await db.query("select first_name,last_name,age,dob,parent_name,email,contact,gender,course,degree from student_info ")
    return data
}

