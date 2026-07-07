const express = require("express");

const router = express.Router();

const {
  getMenu,
  addMenu,
} = require("../controllers/menuController");

router.get("/", getMenu);

router.post("/", addMenu);

module.exports = router;