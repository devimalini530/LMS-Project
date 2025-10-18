package lms.application.controller;

import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import lms.application.entity.Student;
import lms.application.service.StudentService;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:3000")
public class StudentController {

    @Autowired
    private StudentService studentService;

    @PostMapping("/register")
    public ResponseEntity<String> registerStudent(@RequestBody Student student) {
        String result = studentService.registerStudent(student);
        if (result.contains("Successful")) {
            return ResponseEntity.ok(result);
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(result);
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginStudent(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String stIdStr = request.get("stId");

        int stId;
        try {
            stId = Integer.parseInt(stIdStr);
        } catch (NumberFormatException e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Invalid Student ID format"));
        }

        String loginResult = studentService.loginStudent(email, stId);

        if ("Login successful!".equals(loginResult)) {
            Optional<Student> studentOpt = studentService.getStudentByEmail(email);
            return ResponseEntity.ok(studentOpt.get());
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("message", loginResult));
        }
    }

    @GetMapping("/profile/{email}")
    public ResponseEntity<?> getStudentProfile(@PathVariable String email) {
        Optional<Student> studentOpt = studentService.getStudentByEmail(email);
        return studentOpt.<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).body("Student not found"));
    }

    @GetMapping("/all")
    public ResponseEntity<?> getAllStudents() {
        return ResponseEntity.ok(studentService.getAllStudents());
    }

    @PutMapping("/approve/{id}")
    public ResponseEntity<?> approveStudent(@PathVariable int id) {
        try {
            String result = studentService.approveStudent(id);
            return ResponseEntity.ok(Map.of("message", result));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", e.getMessage()));
        }
    }

    @PutMapping("/reject/{id}")
    public ResponseEntity<?> rejectStudent(@PathVariable int id) {
        try {
            String result = studentService.rejectStudent(id);
            return ResponseEntity.ok(Map.of("message", result));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", e.getMessage()));
        }
    }
}
