//Aquí se decide que hacer con la petición y qué respuesta enviar


const predictionService = require("../services/prediction.service");
// Consultar características
function getFeatures(req, res) {
 res.json({
 features: predictionService.getFeatures()
 });
}
// Procesar petición de predicción
async function predict(req, res) {
 try {
 const { features,meta } = req.body || {  };
 
 const inicio = Date.now();
 const prediccion = await predictionService.predict(features);
 const latencyMs = Date.now() - inicio;
 const documento = {
    prediction: prediccion,
    timestamp: new Date(),
    latencyMs:latencyMs,
    meta:meta
 };
 const documentoGuardado =  await predictionService.savePrediction(documento)
 res.status(201).json({
    "predictionId": documentoGuardado._id ,
    "prediction": documentoGuardado.prediction,
    "timestamp": documentoGuardado.timestamp,
    "latencyMs": documentoGuardado.latencyMs
 });

 } catch (error) {
 console.error(error);
 res.status(error.status || 500).json({
 error: error.status === 400
 ? error.message
 : "Error al ejecutar la predicción"
 });
 }
}
// Para ver si esta funcionando el servidor

function getHealth(req, res){
    res.json({
        "status": "ok",  //responde a quien hizo la petición, para confirmar que esta activo
        "service": "prediction-service" // dice quien responde
    });
}

function getReady(req,res){
    if (predictionService.isModelReady()){
        res.json({
        "ready": true,
        "modelVersion": "v1.0"
        });
    }

    else{ res.status(503).json({   
        "ready": false,
        "modelVersion": "v1.0",
        "message": "Model is not ready"
        });

    }
}

module.exports = {
 getFeatures,
 predict,
 getHealth,
 getReady
};