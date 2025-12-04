package com.udesc.eventmanager.data.repository

import com.udesc.eventmanager.data.model.*
import com.udesc.eventmanager.data.remote.EventManagerApi
import com.udesc.eventmanager.data.remote.LoginRequest
import com.udesc.eventmanager.data.remote.RegistrationRequest
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class EventRepository @Inject constructor(
    private val api: EventManagerApi
) {
    suspend fun getEvents() = api.getEvents()
    suspend fun getEvent(id: String) = api.getEvent(id)
    suspend fun getEventsByCategory(categoryId: String) = api.getEventsByCategory(categoryId)
    suspend fun getCategories() = api.getCategories()
}

@Singleton
class RegistrationRepository @Inject constructor(
    private val api: EventManagerApi
) {
    suspend fun getRegistrations() = api.getRegistrations()
    suspend fun getRegistrationsByEvent(eventId: String) = api.getRegistrationsByEvent(eventId)
    suspend fun createRegistration(request: RegistrationRequest) = api.createRegistration(request)
    suspend fun checkIn(id: String) = api.checkIn(id)
    suspend fun getRegistrationByQrCode(qrCode: String) = api.getRegistrationByQrCode(qrCode)
}

@Singleton
class ScheduleRepository @Inject constructor(
    private val api: EventManagerApi
) {
    suspend fun getSchedulesByEvent(eventId: String) = api.getSchedulesByEvent(eventId)
}

@Singleton
class TicketRepository @Inject constructor(
    private val api: EventManagerApi
) {
    suspend fun getTicketsByEvent(eventId: String) = api.getTicketsByEvent(eventId)
}

@Singleton
class UserRepository @Inject constructor(
    private val api: EventManagerApi
) {
    suspend fun login(email: String, password: String) = api.login(LoginRequest(email, password))
}
