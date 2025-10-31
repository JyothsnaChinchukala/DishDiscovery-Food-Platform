import express from "express";
import upload from "../middlewares/multer.js";
import {
  getChefItems,
  addChefItems,
  editChefItems,
  deleteChefItems,
} from "../controllers/chefController.js";
import userAuthenticator from "../controllers/userAuthenticator.js";
const router = express.Router();

router.get("/", userAuthenticator, getChefItems);

router.post("/", userAuthenticator, upload.single("imageUrl"), addChefItems);

router.put("/:id", userAuthenticator, upload.single("imageUrl"), editChefItems);

router.delete("/:id", userAuthenticator, deleteChefItems);

export default router;
