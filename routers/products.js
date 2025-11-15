import express from "express";
import multer from "multer";
import { addProduct, getProducts } from "../controllers/productController.js";

const router = express.Router();
const storage = multer.diskStorage({
  destination: "uploads/produk",
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

router.post("/", upload.single("image"), addProduct);
router.get("/", getProducts);

export default router;
