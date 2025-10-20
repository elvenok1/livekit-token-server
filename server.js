const express = require('express');
    const cors = require('cors');
    const { AccessToken } = require('livekit-server-sdk');
    
    const app = express();
    app.use(cors()); // Permite peticiones desde tu sitio web
    const port = 3000;
    
    // ¡Estas claves las configurarás en EasyPanel como variables de entorno!
    const LIVEKIT_API_KEY = process.env.LIVEKIT_API_KEY;
    const LIVEKIT_API_SECRET = process.env.LIVEKIT_API_SECRET;
    
    app.get('/get-token', (req, res) => {
      const roomName = 'mi-sala-de-agente'; // Nombre de la sala
      const participantName = 'usuario-' + Math.random().toString(36).substring(7);
    
      const at = new AccessToken(LIVEKIT_API_KEY, LIVEKIT_API_SECRET, { identity: participantName });
      at.addGrant({ roomJoin: true, room: roomName });
    
      res.json({ token: at.toJwt() });
    });
    
    app.listen(port, () => {
      console.log(`Servidor de tokens escuchando en http://localhost:${port}`);
    });