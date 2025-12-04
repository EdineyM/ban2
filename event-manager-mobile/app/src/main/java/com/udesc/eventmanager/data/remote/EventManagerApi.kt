package com.udesc.eventmanager.data.remote

import com.udesc.eventmanager.data.model.*
import retrofit2.http.*

interface EventManagerApi {
    
    // Events
    @GET("events")
    suspend fun getEvents(): List<Event>
    
    @GET("events/{id}")
    suspend fun getEvent(@Path("id") id: String): Event
    
    @GET("events/category/{categoryId}")
    suspend fun getEventsByCategory(@Path("categoryId") categoryId: String): List<Event>
    
    // Categories
    @GET("categories")
    suspend fun getCategories(): List<Category>
    
    // Registrations
    @GET("registrations")
    suspend fun getRegistrations(): List<Registration>
    
    @GET("registrations/event/{eventId}")
    suspend fun getRegistrationsByEvent(@Path("eventId") eventId: String): List<Registration>
    
    @POST("registrations")
    suspend fun createRegistration(@Body registration: RegistrationRequest): Registration
    
    @POST("registrations/{id}/checkin")
    suspend fun checkIn(@Path("id") id: String): Registration
    
    @GET("registrations/qrcode/{qrCode}")
    suspend fun getRegistrationByQrCode(@Path("qrCode") qrCode: String): Registration
    
    // Schedule
    @GET("schedules/event/{eventId}")
    suspend fun getSchedulesByEvent(@Path("eventId") eventId: String): List<Schedule>
    
    // Tickets
    @GET("tickets/event/{eventId}")
    suspend fun getTicketsByEvent(@Path("eventId") eventId: String): List<Ticket>
    
    // Users
    @POST("users/login")
    suspend fun login(@Body credentials: LoginRequest): User
}

data class RegistrationRequest(
    val eventId: String,
    val participantId: String,
    val ticketId: String
)

data class LoginRequest(
    val email: String,
    val password: String
)
