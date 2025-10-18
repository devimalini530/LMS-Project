package lms.application.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;


import lms.application.entity.Trainer;

@Repository
public interface TrainerRepository extends JpaRepository<Trainer, Integer> {
    Trainer findByEmailAndTrIdAndStatus(String email, int trId, String status);
    Optional<Trainer> findByCourse(String course);
}
