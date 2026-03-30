package com.example.demo.controller;

import com.example.demo.service.AIService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "*")
public class AIController {

    private final AIService aiService;

    public AIController(AIService aiService) {
        this.aiService = aiService;
    }

    /**
     * Get comprehensive AI guidance for a student
     * Calculates level automatically, updates status, and provides tailored recommendations
     * 
     * @param studentId the student ID
     * @return StudentGuidance object with category, message, companies, and metrics
     */
    @GetMapping("/{studentId}")
    public ResponseEntity<AIService.StudentGuidance> getGuidance(@PathVariable Long studentId) {
        try {
            AIService.StudentGuidance guidance = aiService.getGuidance(studentId);
            return ResponseEntity.ok(guidance);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
