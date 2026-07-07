package com.hexaware.lms.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import com.hexaware.lms.entity.User;
import com.hexaware.lms.service.ILibraryService;

@RestController
@RequestMapping("/users")
public class UserController {

    @Autowired
    private ILibraryService libraryService;

    @PostMapping
    public ResponseEntity<User> addUser(@Valid @RequestBody User user) {
        User savedUser = libraryService.addUser(user);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedUser);
    }

    @GetMapping("/{id}")
    public ResponseEntity<User> viewUserById(@PathVariable int id) {
        return ResponseEntity.ok(libraryService.viewUserById(id));
    }
}