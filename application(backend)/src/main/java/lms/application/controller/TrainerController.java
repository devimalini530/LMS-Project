package lms.application.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import lms.application.entity.Trainer;
import lms.application.service.TrainerService;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/trainers")
public class TrainerController {

    @Autowired
    private TrainerService trainerService;

    // ✅ GET all trainers
    @GetMapping
    public ResponseEntity<?> getAllTrainers() {
        return ResponseEntity.ok(trainerService.getAllTrainers());
    }

    // ✅ GET trainer by ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getTrainerById(@PathVariable("id") int trId) {
        Trainer trainer = trainerService.getTrainerById(trId);
        if (trainer != null) return ResponseEntity.ok(trainer);
        return ResponseEntity.notFound().build();
    }

    // ✅ POST add trainer
    @PostMapping
    public ResponseEntity<?> addTrainer(@RequestBody Trainer trainer) {
        Trainer saved = trainerService.save(trainer);
        return ResponseEntity.ok(saved);
    }

    // ✅ POST login trainer
    @PostMapping("/login")
    public ResponseEntity<?> loginTrainer(@RequestBody Map<String, String> loginData) {
        String email = loginData.get("email");
        String trIdStr = loginData.get("trId");

        if(email == null || trIdStr == null) {
            return ResponseEntity.badRequest().body("Email and Trainer ID required");
        }

        try {
            int trId = Integer.parseInt(trIdStr);
            Trainer trainer = trainerService.getTrainerById(trId);

            if(trainer != null && trainer.getEmail().equals(email) && trainer.getStatus().equalsIgnoreCase("active")) {
                return ResponseEntity.ok(trainer);
            } else {
                return ResponseEntity.status(401).body("Invalid credentials or inactive trainer");
            }
        } catch (NumberFormatException e) {
            return ResponseEntity.badRequest().body("Invalid Trainer ID format");
        }
    }

    // ✅ PUT update trainer
    @PutMapping("/{id}")
    public ResponseEntity<?> updateTrainer(@PathVariable("id") int trId, @RequestBody Trainer trainer) {
        Trainer existing = trainerService.getTrainerById(trId);
        if(existing != null) {
            existing.setTrName(trainer.getTrName());
            existing.setEmail(trainer.getEmail());
            existing.setCourse(trainer.getCourse());
            existing.setSubject(trainer.getSubject());
            existing.setStatus(trainer.getStatus());
            Trainer updated = trainerService.save(existing);
            return ResponseEntity.ok(updated);
        }
        return ResponseEntity.notFound().build();
    }

    // ✅ DELETE trainer
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTrainer(@PathVariable("id") int trId) {
        trainerService.deleteTrainerById(trId);
        return ResponseEntity.ok("Trainer deleted successfully!");
    }
}
