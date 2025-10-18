package lms.application.controller;
import lms.application.entity.Batch;
import lms.application.service.BatchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/batches")
@CrossOrigin(origins = "http://localhost:3000")
public class BatchController {

    @Autowired
    private BatchService batchService;

    // ✅ Create multiple batches
    @PostMapping("/save")
    public ResponseEntity<List<Batch>> createBatches(@RequestBody List<Batch> batches) {
        List<Batch> savedBatches = batches.stream()
                                          .map(batchService::saveBatch)
                                          .collect(Collectors.toList());
        return ResponseEntity.ok(savedBatches);
    }

    // ✅ Get all batches
    @GetMapping("/all")
    public ResponseEntity<List<Batch>> getAllBatches() {
        List<Batch> batches = batchService.getAllBatches();
        return ResponseEntity.ok(batches);
    }

    // ✅ Get batch by ID
    @GetMapping("/{id}")
    public ResponseEntity<Batch> getBatchById(@PathVariable int id) {
        Optional<Batch> batch = batchService.getBatchById(id);
        return batch.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    // ✅ Update batch
    @PutMapping("/update/{id}")
    public ResponseEntity<Batch> updateBatch(@PathVariable int id, @RequestBody Batch batchDetails) {
        Optional<Batch> optionalBatch = batchService.getBatchById(id);
        if (!optionalBatch.isPresent()) {
            return ResponseEntity.notFound().build();
        }

        Batch batch = optionalBatch.get();
        batch.setBatchName(batchDetails.getBatchName());
        batch.setStartDate(batchDetails.getStartDate());
        batch.setEndDate(batchDetails.getEndDate());
        batch.setClassStart(batchDetails.getClassStart());
        batch.setClassEnd(batchDetails.getClassEnd());
        batch.setCourse(batchDetails.getCourse());
        batch.setSubject(batchDetails.getSubject());
        batch.setTrainer(batchDetails.getTrainer());
        batch.setAdmin(batchDetails.getAdmin());

        Batch updatedBatch = batchService.saveBatch(batch);
        return ResponseEntity.ok(updatedBatch);
    }

    // ✅ Delete batch
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deleteBatch(@PathVariable int id) {
        Optional<Batch> optionalBatch = batchService.getBatchById(id);
        if (!optionalBatch.isPresent()) {
            return ResponseEntity.notFound().build();
        }

        batchService.deleteBatch(id);
        return ResponseEntity.ok().build();
    }
}
