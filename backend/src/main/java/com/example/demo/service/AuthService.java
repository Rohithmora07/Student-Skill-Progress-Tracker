package com.example.demo.service;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class AuthService {

    private static final Logger logger = LoggerFactory.getLogger(AuthService.class);

    @Autowired
    private UserRepository userRepository;

    /**
     * Register a new user
     * @param user User object with name, email, password
     * @return String with status message
     */
    public String register(User user) {
        // Check if email already exists
        Optional<User> existingUser = userRepository.findByEmail(user.getEmail().trim());
        
        if (existingUser.isPresent()) {
            logger.warn("❌ Email already exists: {}", user.getEmail());
            return "User already exists";
        }

        // Save the new user
        user.setEmail(user.getEmail().trim());
        user.setPassword(user.getPassword().trim());
        userRepository.save(user);
        logger.info("✅ User registered: {}", user.getEmail());
        return "Registered successfully";
    }

    /**
     * Login user by email and password
     * @param email User email
     * @param password User password
     * @return User object if valid, null if invalid
     */
    public User login(String email, String password) {
        Optional<User> user = userRepository.findByEmail(email.trim());

        if (user.isPresent() && user.get().getPassword().trim().equals(password.trim())) {
            logger.info("✅ Login successful for: {}", email);
            return user.get();
        }

        logger.warn("❌ Login failed for: {}", email);
        return null; // Invalid credentials
    }
}
