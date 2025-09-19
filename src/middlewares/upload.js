import multer from 'multer'
import path from 'path'

// pasta destino
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/')
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname)
    const nomeArquivo = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`
    cb(null, nomeArquivo)
  }
})

// validação de tipo
const fileFilter = (req, file, cb) => {
  const tiposPermitidos = ['.png', '.jpg', '.jpeg']
  const ext = path.extname(file.originalname).toLowerCase()
  if (!tiposPermitidos.includes(ext)) {
    return cb(new Error('Apenas arquivos PNG, JPG e JPEG são permitidos'), false)
  }
  cb(null, true)
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 } // 2MB
})

export default upload;
