const path = require('path');
const fs = require('fs');
const multer = require('multer');

const FILE_TYPE_MAP = {
  'image/png': 'png',
  'image/jpeg': 'jpeg',
  'image/jpg': 'jpg',
  'image/gif': 'gif',
  'image/bmp': 'bmp'
};

const storage = multer.diskStorage({
  destination: function (req, file, cb) {

    const isValid = FILE_TYPE_MAP[file.mimetype];
    let uploadError = new Error('invalid image type');

    if (isValid) uploadError = null;

  
   let uploadPath = 'uploads/others';
 console.log("baseUrl:",req.baseUrl)
if (req.baseUrl.startsWith('/v1/auth')) {
  uploadPath = 'uploads/users';
} else if (req.baseUrl.startsWith('/api')) {
  uploadPath = 'uploads/products';
}

    
    fs.mkdirSync(uploadPath, { recursive: true });

   
    cb(uploadError, uploadPath);
  },

  filename: function (req, file, cb) {
    const fileName = file.originalname.split(' ').join('-');
    const extension = FILE_TYPE_MAP[file.mimetype];

    cb(null, `${fileName}-${Date.now()}.${extension}`);
  }
});

const upload = multer({ storage });

module.exports = upload;