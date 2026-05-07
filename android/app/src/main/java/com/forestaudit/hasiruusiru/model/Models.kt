package com.forestaudit.hasiruusiru.model

import com.google.firebase.firestore.GeoPoint
import com.google.firebase.firestore.ServerTimestamp
import java.util.Date

data class Tree(
    val id: String = "",
    val location: GeoPoint = GeoPoint(12.9716, 77.5946),
    val type: String = "tree", // "tree" or "pit"
    val speciesId: String = "",
    val health: String = "healthy",
    val girth: Int = 20,
    val note: String = "",
    val auditorId: String = "",
    @ServerTimestamp val createdAt: Date? = null
)

data class Species(
    val id: String,
    val nameEn: String,
    val nameKn: String,
    val scientificName: String,
    val oxygenFactor: Double,
    val imageUrl: String,
    val descriptionEn: String,
    val descriptionKn: String
)
