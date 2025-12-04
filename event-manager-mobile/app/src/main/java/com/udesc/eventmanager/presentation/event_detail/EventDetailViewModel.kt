package com.udesc.eventmanager.presentation.event_detail

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.udesc.eventmanager.data.model.Event
import com.udesc.eventmanager.data.model.Schedule
import com.udesc.eventmanager.data.repository.EventRepository
import com.udesc.eventmanager.data.repository.ScheduleRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch
import javax.inject.Inject

@HiltViewModel
class EventDetailViewModel @Inject constructor(
    private val eventRepository: EventRepository,
    private val scheduleRepository: ScheduleRepository
) : ViewModel() {

    private val _uiState = MutableStateFlow<EventDetailUiState>(EventDetailUiState.Loading)
    val uiState: StateFlow<EventDetailUiState> = _uiState

    fun loadEvent(eventId: String) {
        viewModelScope.launch {
            _uiState.value = EventDetailUiState.Loading
            try {
                val event = eventRepository.getEvent(eventId)
                val schedules = scheduleRepository.getSchedulesByEvent(eventId)
                _uiState.value = EventDetailUiState.Success(event, schedules)
            } catch (e: Exception) {
                _uiState.value = EventDetailUiState.Error(e.message ?: "Erro ao carregar evento")
            }
        }
    }
}

sealed class EventDetailUiState {
    object Loading : EventDetailUiState()
    data class Success(val event: Event, val schedules: List<Schedule>) : EventDetailUiState()
    data class Error(val message: String) : EventDetailUiState()
}
