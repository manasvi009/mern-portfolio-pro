import asyncHandler from "../utils/asyncHandler.js";

export const handleUpload = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error("File is required");
  }

  const fileUrl = `${req.protocol}://${req.get("host")}/uploads/${req.uploadFolder}/${req.file.filename}`;

  res.status(201).json({
    success: true,
    message: "Upload successful",
    data: {
      fileUrl,
      filename: req.file.filename,
    },
  });
});
