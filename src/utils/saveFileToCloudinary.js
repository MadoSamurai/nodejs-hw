import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
  secure: true,
});

export const saveFileToCloudinary = async (buffer, userId) => {
  const options = {
    folder: 'users-app/avatars',
    public_id: `avatar_${userId}`,
    overwrite: true,
    resource_type: 'image',
  };
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      options,
      (err, result) => {
        if (err) {
          return reject(err);
        }
        resolve(result);
      },
    );
    uploadStream.end(buffer);
  });
};
