package lms.application.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import lms.application.entity.Material;

@Repository
public interface Materialrepository extends JpaRepository<Material, Integer> {
    List<Material> findByTrainerTrId(int trId);
}
