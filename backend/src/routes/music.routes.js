import express from "express"
import { musicCreate,albumController,getAllMusicController,getAllAlbum,getUserAlbum } from "../controller/music.controller.js";
import {identifyUser,authArtist} from "../middleware/identifyUser.middleware.js";
import multer from "multer";
 
const musicRouter  = express.Router();

const upload = multer({
  storage: multer.memoryStorage()
});
musicRouter.post("/create", upload.single("music"),identifyUser,musicCreate)
musicRouter.post("/album",identifyUser,albumController)
musicRouter.get("/get-music",authArtist,getAllMusicController)
musicRouter.get("/get-album",identifyUser,getAllAlbum)
musicRouter.get("/get-album/:albumId",identifyUser,getUserAlbum)








export default musicRouter;