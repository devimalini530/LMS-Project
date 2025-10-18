package lms.application.service;
import lms.application.entity.Batch;
import lms.application.repository.BatchRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BatchService {

    @Autowired
    private BatchRepository batchRepository;

    // Create or Update batch
    public Batch saveBatch(Batch batch) {
        return batchRepository.save(batch);
    }

    // Get all batches
    public List<Batch> getAllBatches() {
        return batchRepository.findAll();
    }

    // Get batch by ID
    public Optional<Batch> getBatchById(int id) {
        return batchRepository.findById(id);
    }

    // Delete batch by ID
    public void deleteBatch(int id) {
        batchRepository.deleteById(id);
    }
}
