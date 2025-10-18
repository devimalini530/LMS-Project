package lms.application.repository;

import lms.application.entity.Batch;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BatchRepository extends JpaRepository<Batch, Integer> {
    // JpaRepository already provides basic CRUD methods
}
