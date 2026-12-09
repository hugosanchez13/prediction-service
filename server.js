

const mongoose = require('mongoose');
const app = require("./src/app");
const predictionService = require(
 "./src/services/prediction.service"
);
const PORT = 3002;
async function iniciar() {
 
 // Arrancar servidor HTTP
 app.listen(PORT, () => {
 console.log(`Servidor en http://localhost:${PORT}`);
 });
 mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/prediction')
.then(() => {
console.log('Conexión a la base de datos establecida');
}).catch(err => {
console.error('Error de conexión a la base de datos:', err);
});

 // Inicializar modelo después de aceptar peticiones
 //Aquí por si el intento de cargar el modelo falla poder seguir atendiendo peticiones
 try {
 await predictionService.initModel();
}
catch(error) {
    console.error("Error al iniciar el modelo:",error);
}

}
iniciar().catch(error => {
 console.error("Error al iniciar el servidor:", error);
 process.exit(1);
});
