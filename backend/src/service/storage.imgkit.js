 import ImageKit from '@imagekit/nodejs';

 import dotenv from "dotenv"
dotenv.config();


 


const imagekitClient = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY 
});

 
async function uploadFiles(file){

    const result = await imagekitClient.files.upload({
        file:file,
        fileName:"music"+ Date.now(),
        folder:"yt_project/music"
    })

    return result


}

 

export default uploadFiles