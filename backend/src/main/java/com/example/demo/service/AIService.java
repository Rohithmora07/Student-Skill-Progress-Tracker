package com.example.demo.service;

import com.example.demo.model.Student;
import com.example.demo.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class AIService {

    private final StudentRepository studentRepo;

    public AIService(StudentRepository studentRepo) {
        this.studentRepo = studentRepo;
    }

    /**
     * Calculate student level using WEIGHTED SCORING algorithm
     * Returns Learning / Intern / Active based on measurable metrics
     * 
     * Weights:
     * - Skill Score: 30%
     * - Project Count: 25%
     * - Problem Solving: 25%
     * - Logical Score: 20%
     */
    public String calculateLevel(Student student) {
        double skillScore = student.getSkillScore() != null ? student.getSkillScore() : 0;
        double projectCount = student.getProjectCount() != null ? student.getProjectCount() : 0;
        double problemSolving = student.getProblemSolvingScore() != null ? student.getProblemSolvingScore() : 0;
        double logicalScore = student.getLogicalScore() != null ? student.getLogicalScore() : 0;

        // Weighted calculation (percentages must sum to 100)
        double weightedScore = (skillScore * 0.30) +
                               (projectCount * 0.25) +
                               (problemSolving * 0.25) +
                               (logicalScore * 0.20);

        // Classification thresholds
        if (weightedScore < 35) {
            return "Learning";
        } else if (weightedScore < 65) {
            return "Intern";
        } else {
            return "Active";
        }
    }

    /**
     * Get personalized AI guidance for a student
     * Automatically calculates level and provides targeted recommendations
     */
    public StudentGuidance getGuidance(Long studentId) {
        Student student = studentRepo.findById(studentId)
            .orElseThrow(() -> new RuntimeException("Student not found: " + studentId));

        // Calculate level based on metrics
        String level = calculateLevel(student);

        // Update student status automatically
        student.setStatus(getStatusFromLevel(level));
        studentRepo.save(student);

        // Generate guidance
        StudentGuidance guidance = new StudentGuidance();
        guidance.setCategory(level);
        guidance.setStudentName(student.getName());
        guidance.setWeightedScore(calculateWeightedScore(student));
        guidance.setMessage(generateEncouragingMessage(level, student.getName(), student.getSkillScore()));
        guidance.setCompanies(getSmartCompanySuggestions(student, level));
        guidance.setMetrics(new MetricsSnapshot(
            student.getSkillScore(),
            student.getProjectCount(),
            student.getProblemSolvingScore(),
            student.getLogicalScore()
        ));

        return guidance;
    }

    /**
     * Map calculated level to display status
     */
    private String getStatusFromLevel(String level) {
        switch (level) {
            case "Learning": return "Learning";
            case "Intern": return "Active";   // Interns are marked as Active status
            case "Active": return "Active";
            default: return "Learning";
        }
    }

    /**
     * Calculate weighted score for analytics
     */
    private double calculateWeightedScore(Student student) {
        double skillScore = student.getSkillScore() != null ? student.getSkillScore() : 0;
        double projectCount = student.getProjectCount() != null ? student.getProjectCount() : 0;
        double problemSolving = student.getProblemSolvingScore() != null ? student.getProblemSolvingScore() : 0;
        double logicalScore = student.getLogicalScore() != null ? student.getLogicalScore() : 0;

        double weighted = (skillScore * 0.30) +
                         (projectCount * 0.25) +
                         (problemSolving * 0.25) +
                         (logicalScore * 0.20);

        return Math.round(weighted * 100.0) / 100.0;
    }

    /**
     * Generate encouraging, positive message based on level and metrics
     */
    private String generateEncouragingMessage(String level, String studentName, Integer skillScore) {
        switch (level) {
            case "Learning":
                return String.format(
                    "🌟 Hey %s! You're on an incredible learning journey. Remember, every expert started exactly where you are. " +
                    "Your dedication to building a strong foundation is admirable. Focus on mastering core concepts, and your growth will be exponential. " +
                    "Keep pushing forward—the best is yet to come! 🚀",
                    studentName
                );
            case "Intern":
                return String.format(
                    "🎯 %s, you're at a pivotal point! You've developed solid technical foundations and have real-world experience. " +
                    "Now it's time to level up—tackle complex challenges, contribute to open-source, and build portfolio projects. " +
                    "Your combination of learning and practical skills makes you incredibly valuable. " +
                    "The industry needs talented professionals like you! 💡",
                    studentName
                );
            case "Active":
                return String.format(
                    "⭐ %s, you're an exceptional talent! Your mastery of technical skills, extensive project portfolio, and exceptional problem-solving " +
                    "make you a standout developer. You're ready for senior roles, architecture decisions, and mentoring others. " +
                    "Consider tech leadership, innovation roles, or specialized domains. Your expertise is in high demand! 🏆",
                    studentName
                );
            default:
                return String.format("Great work, %s! Your learning journey is progressing beautifully!", studentName);
        }
    }

    /**
     * Generate SMART, DYNAMIC company recommendations based on actual student metrics
     * Different students get different recommendations based on their specific strengths
     */
    private List<String> getSmartCompanySuggestions(Student student, String level) {
        List<String> suggestions = new ArrayList<>();

        int skillScore = student.getSkillScore() != null ? student.getSkillScore() : 0;
        int projectCount = student.getProjectCount() != null ? student.getProjectCount() : 0;
        int problemSolving = student.getProblemSolvingScore() != null ? student.getProblemSolvingScore() : 0;

        switch (level) {
            case "Learning":
                suggestions.addAll(getLearningGuidance(skillScore, projectCount));
                break;
            case "Intern":
                suggestions.addAll(getInternGuidance(skillScore, projectCount, problemSolving));
                break;
            case "Active":
                suggestions.addAll(getActiveGuidance(skillScore, projectCount, problemSolving));
                break;
        }

        // Remove duplicates while preserving order
        return suggestions.stream()
            .distinct()
            .limit(6)  // Limit to 6 recommendations
            .collect(Collectors.toList());
    }

    /**
     * Learning Level: Focus on foundational opportunities
     */
    private List<String> getLearningGuidance(int skillScore, int projectCount) {
        List<String> companies = new ArrayList<>();

        if (projectCount < 20) {  // Few projects
            companies.add("📚 Build 3-5 mini projects: Todo app, Calculator, Chat bot");
            companies.add("🏆 Participate in: Coding challenge platforms (HackerRank, LeetCode)");
        }

        if (skillScore < 40) {  // Low skill
            companies.add("📖 Master fundamentals: Data Structures & Algorithms basics");
            companies.add("🎓 Recommended courses: Udemy, freeCodeCamp, Coursera");
        }

        companies.add("🌐 Start open-source: Contribute to beginner-friendly repos");
        companies.add("💻 Explore internships: Startup internship programs");
        companies.add("👥 Join communities: CodeChef, GeeksforGeeks forums");

        return companies;
    }

    /**
     * Intern Level: Growth-focused, competitive opportunities
     */
    private List<String> getInternGuidance(int skillScore, int projectCount, int problemSolving) {
        List<String> companies = new ArrayList<>();

        if (projectCount >= 30 && skillScore >= 60) {  // Good experience
            companies.add("🚀 Target Growth-Stage: Swiggy, Zomato, Flipkart, Unacademy");
            companies.add("💼 Service Companies: TCS, Infosys, Wipro senior associate roles");
        } else {
            companies.add("🏢 Service-Based: TCS, Capgemini, Tech Mahindra internships");
            companies.add("📈 Growth Stage: OYO, Meesho, Byjus internship programs");
        }

        if (problemSolving >= 65) {  // Strong problem solver
            companies.add("🧠 Specialized Roles: Goldman Sachs internship, Bloomberg Engineering");
        } else {
            companies.add("🎯 Competitive Coding: Amazon ML Summer, Google Code Jam prep");
        }

        companies.add("🌟 Freelance: Upwork, Fiverr for real-world experience");
        companies.add("📱 Explore: Government internships, NASSCOM programs");

        return companies;
    }

    /**
     * Active Level: Senior, specialized, and leadership opportunities
     */
    private List<String> getActiveGuidance(int skillScore, int projectCount, int problemSolving) {
        List<String> companies = new ArrayList<>();

        if (skillScore >= 85 && projectCount >= 50) {  // Expert level
            companies.add("🏆 FAANG Premium: Google, Apple, Amazon senior engineer roles");
            companies.add("💎 Specialized: GitHub, GitLab, HashiCorp, Stripe engineering");
        } else if (skillScore >= 70 && projectCount >= 40) {  // Strong senior
            companies.add("⭐ FAANG Core: Microsoft, Amazon, Facebook engineering");
            companies.add("🚀 Unicorns: Airbnb, Uber, Dropbox senior roles");
        } else {  // Solid Active
            companies.add("🌟 Tech Leaders: Spotify, Shopify, Atlassian");
            companies.add("💼 Fintech: Morgan Stanley, Citadel, Stripe");
        }

        if (problemSolving >= 80) {  // Elite problem solver
            companies.add("🧠 Research Roles: Google Brain, DeepMind, Meta AI");
            companies.add("🔬 Tech Leads: Intel Labs, Qualcomm Research");
        } else {
            companies.add("📊 Architecture: Solutions Architect roles at major tech firms");
            companies.add("👨‍💼 Management: Engineering Manager tracks (Amazon, Google)");
        }

        companies.add("💡 Startups: Lead engineer / Co-founder roles in funded startups");

        return companies;
    }

    // ==================== Response Classes ====================

    public static class StudentGuidance {
        private String category;
        private String studentName;
        private double weightedScore;
        private String message;
        private List<String> companies;
        private MetricsSnapshot metrics;

        // Getters
        public String getCategory() { return category; }
        public void setCategory(String category) { this.category = category; }

        public String getStudentName() { return studentName; }
        public void setStudentName(String studentName) { this.studentName = studentName; }

        public double getWeightedScore() { return weightedScore; }
        public void setWeightedScore(double weightedScore) { this.weightedScore = weightedScore; }

        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }

        public List<String> getCompanies() { return companies; }
        public void setCompanies(List<String> companies) { this.companies = companies; }

        public MetricsSnapshot getMetrics() { return metrics; }
        public void setMetrics(MetricsSnapshot metrics) { this.metrics = metrics; }
    }

    public static class MetricsSnapshot {
        private int skillScore;
        private int projectCount;
        private int problemSolvingScore;
        private int logicalScore;

        public MetricsSnapshot(int skillScore, int projectCount, int problemSolvingScore, int logicalScore) {
            this.skillScore = skillScore;
            this.projectCount = projectCount;
            this.problemSolvingScore = problemSolvingScore;
            this.logicalScore = logicalScore;
        }

        public int getSkillScore() { return skillScore; }
        public int getProjectCount() { return projectCount; }
        public int getProblemSolvingScore() { return problemSolvingScore; }
        public int getLogicalScore() { return logicalScore; }
    }
}
