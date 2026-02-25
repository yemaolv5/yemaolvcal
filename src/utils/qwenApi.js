const endpoint = 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions'

export async function recognizeFood(base64Image, apiKey) {
  if (!apiKey) throw new Error('请先在设置中填写 API Key')

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'qwen-vl-plus',
      messages: [{
        role: 'user',
        content: [
          {
            type: 'image_url',
            image_url: { url: `data:image/jpeg;base64,${base64Image}` }
          },
          {
            type: 'text',
            text: '识别图片中的食物，只返回JSON格式，不要其他文字：{"name":"食物名称","calories":热量数字,"carbs":碳水克数,"protein":蛋白质克数,"fat":脂肪克数,"unit":"份量描述","weight":重量数字}，热量单位kcal，重量单位g，数值为每份的量'
          }
        ]
      }],
      stream: false
    })
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error(err.error?.message || `请求失败 ${response.status}`)
  }

  const data = await response.json()
  const text = data.choices?.[0]?.message?.content || ''

  // 提取 JSON
  const match = text.match(/\{[\s\S]*\}/)
  if (!match) throw new Error('AI 返回格式异常：' + text)

  const result = JSON.parse(match[0])
  return {
    id: Date.now(),
    name: result.name || '未知食物',
    calories: Number(result.calories) || 0,
    carbs: Number(result.carbs) || 0,
    protein: Number(result.protein) || 0,
    fat: Number(result.fat) || 0,
    unit: result.unit || '份',
    weight: Number(result.weight) || 100,
    category: 'AI识别',
    image: '📷',
  }
}
