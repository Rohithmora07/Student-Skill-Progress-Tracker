package com.example.demo.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "students")
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String role;      // student / intern
    private String skills;    // e.g. "Java, React, SQL"
    private String status;    // Active / Learning / Placed (AUTO-CALCULATED)
    private String email;
    
    // Measurable Metrics for AI Classification (all 0-100 scale)
    private Integer skillScore;           // Technical skill proficiency (0-100)
    private Integer projectCount;         // Number of completed projects (0-100, where 100 = 10+ projects)
    private Integer problemSolvingScore;  // Problem-solving ability (0-100)
    private Integer logicalScore;         // Logical thinking capacity (0-100)
    
    private LocalDateTime lastUpdated;

    @PrePersist
    @PreUpdate
    public void updateTimestamp() {
        this.lastUpdated = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public String getSkills() { return skills; }
    public void setSkills(String skills) { this.skills = skills; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public LocalDateTime getLastUpdated() { return lastUpdated; }
    public void setLastUpdated(LocalDateTime lastUpdated) { this.lastUpdated = lastUpdated; }

    public Integer getSkillScore() { return skillScore != null ? skillScore : 0; }
    public void setSkillScore(Integer skillScore) { this.skillScore = skillScore; }

    public Integer getProjectCount() { return projectCount != null ? projectCount : 0; }
    public void setProjectCount(Integer projectCount) { this.projectCount = projectCount; }

    public Integer getProblemSolvingScore() { return problemSolvingScore != null ? problemSolvingScore : 0; }
    public void setProblemSolvingScore(Integer problemSolvingScore) { this.problemSolvingScore = problemSolvingScore; }

    public Integer getLogicalScore() { return logicalScore != null ? logicalScore : 0; }
    public void setLogicalScore(Integer logicalScore) { this.logicalScore = logicalScore; }
}
