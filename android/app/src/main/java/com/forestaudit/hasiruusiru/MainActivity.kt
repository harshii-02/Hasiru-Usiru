package com.forestaudit.hasiruusiru

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import com.forestaudit.hasiruusiru.viewmodel.MainViewModel
import com.google.maps.android.compose.*
import androidx.lifecycle.viewmodel.compose.viewModel
import com.google.android.gms.maps.model.CameraPosition
import com.google.android.gms.maps.model.LatLng
import com.google.maps.android.compose.Marker
import com.google.maps.android.compose.rememberMarkerState

import com.forestaudit.hasiruusiru.ui.ChatScreen
import com.forestaudit.hasiruusiru.viewmodel.ChatViewModel

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            HasiruUsiruTheme {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = MaterialTheme.colorScheme.background
                ) {
                    MainScreen()
                }
            }
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun MainScreen(viewModel: MainViewModel = viewModel(), chatViewModel: ChatViewModel = viewModel()) {
    val trees by viewModel.trees.collectAsState()
    val user by viewModel.user.collectAsState()
    var currentTab by remember { mutableStateOf("map") }
    
    val bangalore = LatLng(12.9716, 77.5946)
    val cameraPositionState = rememberCameraPositionState {
        position = CameraPosition.fromLatLngZoom(bangalore, 12f)
    }

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("Hasiru Usiru Auditor", style = MaterialTheme.typography.titleLarge) },
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = Color(0xFF059669),
                    titleContentColor = Color.White
                )
            )
        },
        bottomBar = {
            NavigationBar(containerColor = Color.White) {
                NavigationBarItem(
                    icon = { /* Map Icon */ },
                    label = { Text("Audit Map") },
                    selected = currentTab == "map",
                    onClick = { currentTab = "map" }
                )
                NavigationBarItem(
                    icon = { /* Chat Icon */ },
                    label = { Text("AI Assistant") },
                    selected = currentTab == "chat",
                    onClick = { currentTab = "chat" }
                )
                NavigationBarItem(
                    icon = { /* Book Icon */ },
                    label = { Text("Species") },
                    selected = currentTab == "species",
                    onClick = { currentTab = "species" }
                )
            }
        }
    ) { padding ->
        Box(modifier = Modifier.padding(padding)) {
            when (currentTab) {
                "map" -> {
                    GoogleMap(
                        modifier = Modifier.fillMaxSize(),
                        cameraPositionState = cameraPositionState
                    ) {
                        trees.forEach { tree ->
                            val position = LatLng(tree.location.latitude, tree.location.longitude)
                            Marker(
                                state = rememberMarkerState(position = position),
                                title = if (tree.type == "pit") "Empty Pit" else "Tree",
                                snippet = tree.note
                            )
                        }
                    }
                }
                "chat" -> {
                    ChatScreen(chatViewModel)
                }
                "species" -> {
                    // Species List Composable
                }
            }
        }
    }
}

@Composable
fun HasiruUsiruTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = lightColorScheme(
            primary = Color(0xFF059669),
            secondary = Color(0xFF10B981),
            tertiary = Color(0xFFF59E0B)
        ),
        content = content
    )
}
