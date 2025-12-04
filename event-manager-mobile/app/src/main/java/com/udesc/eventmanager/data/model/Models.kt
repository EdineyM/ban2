package com.udesc.eventmanager.data.model

import android.os.Parcelable
import kotlinx.parcelize.Parcelize

@Parcelize
data class Event(
    val id: String,
    val name: String,
    val description: String,
    val imageUrl: String? = null,
    val startDate: String,
    val endDate: String,
    val organizer: User? = null,
    val category: Category? = null,
    val location: Location? = null,
    val maxParticipants: Int,
    val status: String,
    val requiresTicket: Boolean = false
) : Parcelable

@Parcelize
data class User(
    val id: String,
    val email: String,
    val name: String,
    val phone: String? = null,
    val cpf: String? = null,
    val role: String,
    val organization: String? = null,
    val biography: String? = null
) : Parcelable

@Parcelize
data class Category(
    val id: String,
    val name: String,
    val description: String? = null,
    val icon: String? = null
) : Parcelable

@Parcelize
data class Location(
    val id: String,
    val name: String,
    val address: String,
    val city: String,
    val state: String,
    val zipCode: String,
    val capacity: Int
) : Parcelable

@Parcelize
data class Registration(
    val id: String,
    val event: Event? = null,
    val participant: User? = null,
    val ticket: Ticket? = null,
    val status: String,
    val qrCode: String,
    val checkedInAt: String? = null,
    val certificateIssued: Boolean = false,
    val certificateIssuedAt: String? = null
) : Parcelable

@Parcelize
data class Ticket(
    val id: String,
    val event: Event? = null,
    val type: String,
    val price: Double,
    val quantity: Int,
    val availableQuantity: Int,
    val description: String? = null
) : Parcelable

@Parcelize
data class Schedule(
    val id: String,
    val event: Event? = null,
    val title: String,
    val description: String? = null,
    val startTime: String,
    val endTime: String,
    val speaker: User? = null,
    val room: String,
    val type: String
) : Parcelable
