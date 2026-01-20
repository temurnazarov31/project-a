const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const {
  listSellingLists,
  getSellingList,
  createSellingList,
  markAsSold
} = require("../controllers/sellingListController");

const router = express.Router();

router.use(authMiddleware);

router.get("/", listSellingLists);
router.get("/:id", getSellingList);
router.post("/", createSellingList);
router.post("/:id/mark-sold", markAsSold);

module.exports = router;
