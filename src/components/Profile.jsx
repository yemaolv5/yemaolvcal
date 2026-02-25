import { useState } from 'react'
import { saveUserProfile } from '../utils/storage'
import { User, Target, Key, ChevronRight } from 'lucide-react'

export default function Profile({ profile, onUpdate }) {
  const [form, setForm] = useState(profile)
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('yemaolvcal_apikey') || '')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    const updated = {
      ...form,
      targetCalories: Number(form.targetCalories),
      targetCarbs: Number(form.targetCarbs),
      targetProtein: Number(form.targetProtein),
      targetFat: Number(form.targetFat),
    }
    saveUserProfile(updated)
    localStorage.setItem('yemaolvcal_apikey', apiKey)
    onUpdate(updated)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const Field = ({ label, field, type = 'text', suffix = '' }) => (
    <div className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
      <span className="text-sm text-gray-600">{label}</span>
      <div className="flex items-center gap-1">
        <input
          type={type}
          value={form[field] ?? ''}
          onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
          className="text-sm font-medium text-gray-800 text-right w-24 outline-none bg-transparent"
        />
        {suffix && <span className="text-xs text-gray-400">{suffix}</span>}
      </div>
    </div>
  )

  return (
    <div className="flex-1 overflow-y-auto pb-24 px-4 pt-12">
      <div className="text-2xl font-bold text-gray-800 mb-5">个人设置</div>

      {/* 基本信息 */}
      <div className="bg-white rounded-3xl shadow-sm p-5 mb-4">
        <div className="flex items-center gap-2 mb-3">
          <User size={16} className="text-green-500" />
          <span className="font-semibold text-gray-700">基本信息</span>
        </div>
        <Field label="昵称" field="name" />
      </div>

      {/* 目标设置 */}
      <div className="bg-white rounded-3xl shadow-sm p-5 mb-4">
        <div className="flex items-center gap-2 mb-3">
          <Target size={16} className="text-green-500" />
          <span className="font-semibold text-gray-700">每日目标</span>
        </div>
        <Field label="热量目标" field="targetCalories" type="number" suffix="kcal" />
        <Field label="碳水目标" field="targetCarbs" type="number" suffix="g" />
        <Field label="蛋白质目标" field="targetProtein" type="number" suffix="g" />
        <Field label="脂肪目标" field="targetFat" type="number" suffix="g" />
      </div>

      {/* API Key */}
      <div className="bg-white rounded-3xl shadow-sm p-5 mb-5">
        <div className="flex items-center gap-2 mb-3">
          <Key size={16} className="text-green-500" />
          <span className="font-semibold text-gray-700">AI 识别设置</span>
        </div>
        <div className="text-xs text-gray-400 mb-2">阿里云 DashScope API Key（用于拍照识别食物）</div>
        <input
          type="password"
          value={apiKey}
          onChange={e => setApiKey(e.target.value)}
          placeholder="sk-xxxxxxxxxxxxxxxx"
          className="w-full text-sm bg-gray-50 rounded-xl px-3 py-2.5 outline-none text-gray-700 font-mono"
        />
      </div>

      <button
        onClick={handleSave}
        className={`w-full py-3.5 rounded-2xl font-semibold text-white transition-colors ${
          saved ? 'bg-green-400' : 'bg-green-500 hover:bg-green-600'
        }`}
      >
        {saved ? '已保存 ✓' : '保存设置'}
      </button>
    </div>
  )
}
