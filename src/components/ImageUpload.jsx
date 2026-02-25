import { useState, useRef } from 'react'
import { Camera, Upload, X, Loader2, AlertCircle } from 'lucide-react'
import { recognizeFood } from '../utils/qwenApi'
import FoodDetail from './FoodDetail'

export default function ImageUpload({ mealType, onAdd, onClose, apiKey }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)
  const [preview, setPreview] = useState('')
  const fileRef = useRef()

  const handleFile = async (file) => {
    if (!file) return
    setError('')
    setResult(null)

    const reader = new FileReader()
    reader.onload = async (e) => {
      const dataUrl = e.target.result
      setPreview(dataUrl)
      const base64 = dataUrl.split(',')[1]
      setLoading(true)
      try {
        const food = await recognizeFood(base64, apiKey)
        setResult(food)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-end z-50" onClick={onClose}>
      <div className="bg-white w-full rounded-t-3xl p-6 pb-8" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-800 text-lg">拍照识别食物</h3>
          <button onClick={onClose} className="text-gray-400"><X size={22} /></button>
        </div>

        {!preview ? (
          <div className="flex gap-3 mb-4">
            <button
              onClick={() => { fileRef.current.accept = 'image/*'; fileRef.current.capture = 'environment'; fileRef.current.click() }}
              className="flex-1 flex flex-col items-center gap-2 py-6 bg-green-50 rounded-2xl text-green-600 border-2 border-dashed border-green-200"
            >
              <Camera size={28} />
              <span className="text-sm font-medium">拍照</span>
            </button>
            <button
              onClick={() => { fileRef.current.removeAttribute('capture'); fileRef.current.click() }}
              className="flex-1 flex flex-col items-center gap-2 py-6 bg-gray-50 rounded-2xl text-gray-500 border-2 border-dashed border-gray-200"
            >
              <Upload size={28} />
              <span className="text-sm font-medium">从相册选择</span>
            </button>
          </div>
        ) : (
          <div className="relative mb-4">
            <img src={preview} alt="预览" className="w-full h-48 object-cover rounded-2xl" />
            {!loading && !result && (
              <button
                onClick={() => { setPreview(''); setError('') }}
                className="absolute top-2 right-2 bg-black/50 text-white rounded-full p-1"
              >
                <X size={16} />
              </button>
            )}
          </div>
        )}

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={e => handleFile(e.target.files[0])}
        />

        {loading && (
          <div className="flex items-center justify-center gap-2 py-4 text-green-600">
            <Loader2 size={20} className="animate-spin" />
            <span className="text-sm">AI 识别中...</span>
          </div>
        )}

        {error && (
          <div className="flex items-center gap-2 p-3 bg-red-50 rounded-xl text-red-500 text-sm mb-3">
            <AlertCircle size={16} />
            {error}
          </div>
        )}

        {result && (
          <FoodDetail
            food={result}
            mealType={mealType}
            onConfirm={onAdd}
            onClose={onClose}
            embedded
          />
        )}
      </div>
    </div>
  )
}
