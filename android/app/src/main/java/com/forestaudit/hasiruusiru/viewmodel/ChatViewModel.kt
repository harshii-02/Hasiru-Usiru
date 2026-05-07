package com.forestaudit.hasiruusiru.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch

data class Message(val role: String, val content: String)

class ChatViewModel : ViewModel() {
    private val _messages = MutableStateFlow<List<Message>>(emptyList())
    val messages: StateFlow<List<Message>> = _messages

    private val _isLoading = MutableStateFlow(false)
    val isLoading: StateFlow<Boolean> = _isLoading

    // In a real app, you'd use the GenerativeModel from Google's SDK
    // val generativeModel = GenerativeModel(modelName = "gemini-1.5-flash", apiKey = "YOUR_API_KEY")

    fun sendMessage(text: String) {
        if (text.isBlank()) return
        
        viewModelScope.launch {
            _messages.value = _messages.value + Message("user", text)
            _isLoading.value = true
            
            // Simulating API call for demonstration
            // In reality: 
            // val response = generativeModel.generateContent(text)
            // _messages.value = _messages.value + Message("model", response.text ?: "")
            
            kotlinx.coroutines.delay(1000)
            _messages.value = _messages.value + Message("model", "I am your Hasiru Usiru assistant. How can I help with Bengaluru's trees?")
            _isLoading.value = false
        }
    }
}
