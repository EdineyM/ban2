package com.udesc.eventmanager.presentation.navigation

sealed class Screen(val route: String) {
    object Events : Screen("events")
    object EventDetail : Screen("event_detail/{eventId}") {
        fun createRoute(eventId: String) = "event_detail/$eventId"
    }
    object MyRegistrations : Screen("my_registrations")
    object QRScanner : Screen("qr_scanner")
    object Profile : Screen("profile")
}
