const multer = require('multer');



// image store
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads'); 
  },
  filename: function (req, file, cb) {
    const ext = file.mimetype.split("/")[1]; 
    cb(null, `${Date.now()}.${ext}`); 
  }
});


const fileFilter = (req, file, cb) => {
  const allowed = ['image/jpeg'];
  if (allowed.includes(file.mimetype)) cb(null, true);
  else cb(new Error('Only PNG allowed'));
};



// limit photo size

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, 
  fileFilter
});

module.exports = upload;
