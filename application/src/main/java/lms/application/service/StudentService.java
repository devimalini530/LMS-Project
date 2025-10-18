package lms.application.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import lms.application.entity.Admin;
import lms.application.entity.Student;
import lms.application.entity.Trainer;
import lms.application.repository.AdminRepository;
import lms.application.repository.StudentRepository;
import lms.application.repository.TrainerRepository;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepo;

    @Autowired
    private AdminRepository adminRepo;

    @Autowired
    private TrainerRepository trainerRepo;

    // Register student
    public String registerStudent(Student student) {
        if (studentRepo.existsByEmail(student.getEmail())) {
            return "Email already Registered!";
        }

        student.setReg_status(0); // pending
        student.setStatus(1);

        Admin defaultAdmin = adminRepo.findAll().stream().findFirst().orElse(null);
        Trainer assignedTrainer = trainerRepo.findByCourse(student.getCourse()).orElse(null);

        if (defaultAdmin == null || assignedTrainer == null) {
            return "Cannot register student: default Admin or Trainer not found.";
        }

        student.setAdmin(defaultAdmin);
        student.setTrainer(assignedTrainer);

        studentRepo.save(student);
        return "Registration Successful!";
    }

    // Get all students
    public List<Student> getAllStudents() {
        return studentRepo.findAll();
    }

    // Approve student
    public String approveStudent(long id) {
        Student student = studentRepo.findById((int) id)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        student.setReg_status(1); // approved
        studentRepo.save(student);
        return "Student approved successfully!";
    }

    // Reject student
    public String rejectStudent(long id) {
        Student student = studentRepo.findById((int) id)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        student.setReg_status(-1); // rejected
        studentRepo.save(student);
        return "Student rejected successfully!";
    }

    // Student login (ID + Email)
    public String loginStudent(String email, int stId) {
        Optional<Student> studentOpt = studentRepo.findById(stId);
        if (studentOpt.isEmpty()) return "Student not found";

        Student student = studentOpt.get();
        if (!student.getEmail().equals(email)) return "Email does not match Student ID";

        if (student.getReg_status() == 0) return "Your registration is pending!";
        if (student.getReg_status() == -1) return "Your registration has been rejected!";

        return "Login successful!";
    }

    // Fetch student by email
    public Optional<Student> getStudentByEmail(String email) {
        return Optional.ofNullable(studentRepo.findByEmail(email));
    }
}
