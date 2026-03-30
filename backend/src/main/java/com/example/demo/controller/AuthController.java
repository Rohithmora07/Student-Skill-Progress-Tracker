package com.example.demo.controller;

import com.example.demo.model.User;
import com.example.demo.service.AuthService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    // ✅ LOGGER
    private static final Logger logger = LoggerFactory.getLogger(AuthController.class);
    
    // ✅ CONSTANT (no duplication)
    private static final String MESSAGE_KEY = "message";

    @Autowired
    private AuthService authService;

    // ✅ REGISTER
    @PostMapping("/register")
    public ResponseEntity<Map<String, String>> register(@RequestBody User user) {
        Map<String, String> response = new HashMap<>();

        String result = authService.register(user);

        if (result.equals("User already exists")) {
            response.put(MESSAGE_KEY, result);
            return ResponseEntity.status(HttpStatus.CONFLICT).body(response);
        }

        response.put(MESSAGE_KEY, result);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // ✅ LOGIN
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {

        String email = credentials.get("email");
        String password = credentials.get("password");

        logger.info("📧 Login attempt for email: {}", email);

        User user = authService.login(email, password);

        if (user == null) {
            Map<String, String> error = new HashMap<>();
            error.put(MESSAGE_KEY, "Invalid email or password"); // ✅ reused
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }

        logger.info("✅ Login endpoint returning user: {}", user.getEmail());
        return ResponseEntity.ok(user);
    }
}