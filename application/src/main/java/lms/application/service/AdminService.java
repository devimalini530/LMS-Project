package lms.application.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import lms.application.entity.Admin;
import lms.application.repository.AdminRepository;

@Service
public class AdminService {

    @Autowired
    private AdminRepository adminRepository;

    public List<Admin> getAllAdmins() {
        return adminRepository.findAll();
    }

    public Admin getAdminById(Integer adminId) {
        Optional<Admin> optional = adminRepository.findById(adminId);
        return optional.orElse(null);
    }

    public Admin save(Admin admin) {
        return adminRepository.save(admin);
    }

    public void deleteAdminById(Integer adminId) {
        adminRepository.deleteById(adminId);
    }

    public Admin login(Integer admId, String email) {
        return adminRepository.findByEmailAndAdmId(email, admId);
    }
}
