import { Router } from "express";
const router = Router();
import studentModel from "../../models/studentModel.js";
import RESPONSE from "../../config/global.js";
import { send, setErrMsg } from "../../helper/responseHelper.js";
import { authenticate } from "../../middleware/authenticate.js";
import { upload } from "../../middleware/uploads.js";
const uploads = upload.single("image");
// const uploads = upload.array("image",4)
//  const uploads = upload.fields([{ name: 'avatar', maxCount: 1 }, { name: 'gallery', maxCount: 8 }])

export default router.post("/", authenticate, async (req, res) => {
  try {
    uploads(req, res, async (err) => {
      if (err) {
        return send(res, setErrMsg(RESPONSE.MULTER_ERR, err));
      }

      if (!req.file || req.file == undefined) {
        return send(res, setErrMsg(RESPONSE.REQUIRED, "image"));
      }

      let filename = req.file.filename;

      let { name, rollno, email } = req.body || {};

      if (!name || name == undefined) {
        // return res.send(RESPONSE.REQUIRED);
        return send(res, setErrMsg(RESPONSE.REQUIRED, "name"));
      }

      if (!email || email == undefined) {
        return send(res, setErrMsg(RESPONSE.REQUIRED, "email"));
      }

      let isEmail = email.match(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/);

      if (!isEmail) {
        return send(res, setErrMsg(RESPONSE.INVALID, "email"));
      }

      if (!rollno || rollno == undefined) {
        return send(res, setErrMsg(RESPONSE.REQUIRED, "rollno"));
      }

      let isRollNo = await studentModel.findOne({
        rollno: rollno,
      });

      if (isRollNo) {
        return send(res, setErrMsg(RESPONSE.ALRDY_EXISTS, "rollno"));
      }

      let isEmailExist = await studentModel.findOne({
        email: email,
      });

      if (isEmailExist) {
        return send(res, setErrMsg(RESPONSE.ALRDY_EXISTS, "email"));
      }

      let teacher_id = req.user.id;
      // await studentModel.create({
      //   name: name,
      //   rollno: rollno,
      //   email: email,
      //   image: filename,
      //   teacher_id: teacher_id, // assigning teacher id
      // });

      return send(res, RESPONSE.SUCCESS);
    });
  } catch (error) {
    console.log("create student", error);
    return send(res, RESPONSE.UNKNOWN_ERR);
  }
});
