import express from "express";
import {
  getCartItems,
  addCartItems,
  editCartItems,
  deleteCartItems,
} from "../controllers/cartController.js";
import userAuthenticator from "../controllers/userAuthenticator.js";
const router = express.Router();

router.get("/", userAuthenticator, getCartItems);

router.post("/", userAuthenticator, addCartItems);

router.put("/:id", userAuthenticator, editCartItems);

router.delete("/:id", userAuthenticator, deleteCartItems);

export default router;
