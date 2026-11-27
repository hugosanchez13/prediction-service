//aquí indicamos que función ejecutar según la petición

const express = require("express");
const controller = require("../controllers/prediction.controller");
const router = express.Router();
router.get("/features", controller.getFeatures);
router.post("/predictions", controller.predict);
router.get("/health",controller.getHealth); // aquí le dice que función ejecutar cuando llegue una petición getHealth
router.get("/ready",controller.getReady);
module.exports = router;