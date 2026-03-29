package com.example.demo.service;

import com.example.demo.model.Student;
import com.example.demo.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository repo;

    public StudentService(StudentRepository repo) {
        this.repo = repo;
    }

    public List<Student> getAllStudents() {
        return repo.findAll();
    }

    public Student createStudent(Student student) {
        return repo.save(student);
    }

    public Student updateStudent(Long id, Student updated) {
        Student existing = repo.findById(id)
            .orElseThrow(() -> new RuntimeException("Student not found: " + id));
        existing.setName(updated.getName());
        existing.setRole(updated.getRole());
        existing.setSkills(updated.getSkills());
        existing.setStatus(updated.getStatus());
        existing.setEmail(updated.getEmail());
        return repo.save(existing);
    }

    public void deleteStudent(Long id) {
        repo.deleteById(id);
    }
}
