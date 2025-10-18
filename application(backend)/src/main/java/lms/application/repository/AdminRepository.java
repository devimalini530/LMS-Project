package lms.application.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import lms.application.entity.Admin;

public interface AdminRepository extends JpaRepository<Admin, Integer> {
    Admin findByEmailAndAdmId(String email, Integer admId);
}
