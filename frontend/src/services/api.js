/** API 调用服务 */
import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

/**
 * 发送聊天消息（流式）
 * @param {string} message - 用户消息
 * @param {Array} conversationHistory - 对话历史
 * @param {Function} onChunk - 接收数据块的回调函数
 * @param {Function} onComplete - 完成回调函数
 * @param {Function} onError - 错误回调函数
 */
export async function sendChatMessageStream(message, conversationHistory = [], onChunk, onComplete, onError) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message,
        conversation_history: conversationHistory
      })
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const reader = response.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''

    while (true) {
      const { done, value } = await reader.read()
      
      if (done) {
        if (onComplete) onComplete()
        break
      }

      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n\n')
      buffer = lines.pop() || ''

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          try {
            const data = JSON.parse(line.slice(6))
            if (data.error) {
              if (onError) onError(data.error)
              return
            }
            if (data.done) {
              if (onComplete) onComplete()
              return
            }
            if (data.content && onChunk) {
              onChunk(data.content)
            }
          } catch (e) {
            console.error('解析 SSE 数据错误:', e)
          }
        }
      }
    }
  } catch (error) {
    console.error('发送消息错误:', error)
    if (onError) onError(error.message)
  }
}

/**
 * 发送聊天消息（非流式，备用）
 */
export async function sendChatMessage(message, conversationHistory = []) {
  try {
    const response = await api.post('/api/chat', {
      message,
      conversation_history: conversationHistory
    })
    return response.data
  } catch (error) {
    console.error('发送消息错误:', error)
    throw error
  }
}

