package com.forestaudit.hasiruusiru.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.forestaudit.hasiruusiru.model.Tree
import com.google.firebase.auth.ktx.auth
import com.google.firebase.firestore.ktx.firestore
import com.google.firebase.ktx.Firebase
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch

class MainViewModel : ViewModel() {
    private val db = Firebase.firestore
    private val auth = Firebase.auth

    private val _trees = MutableStateFlow<List<Tree>>(emptyList())
    val trees: StateFlow<List<Tree>> = _trees

    private val _user = MutableStateFlow(auth.currentUser)
    val user: StateFlow<com.google.firebase.auth.FirebaseUser?> = _user

    init {
        listenToTrees()
        auth.addAuthStateListener {
            _user.value = it.currentUser
        }
    }

    private fun listenToTrees() {
        db.collection("trees")
            .addSnapshotListener { snapshot, _ ->
                if (snapshot != null) {
                    _trees.value = snapshot.toObjects(Tree::class.java)
                }
            }
    }

    fun addTree(tree: Tree) {
        val user = _user.value ?: return
        val newTree = tree.copy(auditorId = user.uid)
        db.collection("trees").add(newTree)
    }
}
