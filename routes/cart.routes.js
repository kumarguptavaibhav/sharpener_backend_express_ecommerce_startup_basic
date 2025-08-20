const express = require("express");
const router = express.Router();
router.get("/:userId", (req, res) => {
  const userId = req.params.userId;
  console.log(`Fetching cart for user with ID: ${userId}`);
});

router.post("/:userId", (req, res) => {
  const userId = parseInt(req.params.userId);
  console.log(`Adding product to cart for user with ID: ${userId}`);
});
module.exports = router;
