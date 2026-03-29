import uploadFiles from "../service/storage.imgkit.js";
import albumModel from "../models/album.model.js";
import musicModel from "../models/music.model.js";

export async function musicCreate(req, res) {
  const decode = req.user;

  console.log("hello baby", decode.role);
  if (decode.role !== "artist") {
    res.status(401).json({
      success: false,
      message: "you can't create a music you'r a user not Artist",
    });
  }

  const { title } = req.body;
  const file = req.file;

  const result = await uploadFiles(file.buffer.toString("base64"));

  const music = await musicModel.create({
    uri: result.url,
    title,
    artist: req.user.id,
  });

  res.status(201).json({
    message: "music created by successfully",
    music,
  });
}
 
export async function albumController(req, res) {
  const role = req.user.role;
 
  if (role !== "artist") {
    return res.status(403).json({
      success: false,
      error: {
        code: "Error from album controller",
        message: "you don't have access to crate a album",
      },
    });
  }
  const { title, music } = req.body;
  const album = await albumModel.create({
    title,
    artist: req.user.id,
    music:music,
  });

  res.status(201).json({
    success: true,
    album,
  });
}

export async function getAllMusicController(req, res) {
  const allMusic = await musicModel.find().limit(2) .populate("artist");

  if (!allMusic) {
    return res.status(401).json({
      success: false,
      error: {
        code: "NOT FOUND SONG",
        message: "some error from get music api",
      },
    });
  }
 
  res.status(200).json({
    message:"fetched all song successfully",
    success:"true",
    allMusic
  })





}
 
export  async function getAllAlbum(req,res){

  const album  = await albumModel.find().select("title artist") 
     
     
 
    if(!album){
    return res.status(401).json({
      success:false,
      error:{
        code:"ERROR",
        message:"some error from get album controller api"
      }
    })
              }
 
   res.status(200).json({
    message:"get album successfully",
    album
   })


}

export async function getUserAlbum(req,res){
 
const albumId = req.params.albumId;

const album = await albumModel.findById(albumId).populate("music");


res.status(201).json({
  message:"user album fetched  successfully"
,  album

})






}


 