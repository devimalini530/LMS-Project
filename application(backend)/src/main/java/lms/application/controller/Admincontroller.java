package lms.application.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import lms.application.entity.Admin;
import lms.application.service.AdminService;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/admin")
public class Admincontroller {

    @Autowired
    private AdminService adminService;

    // Get all admins
    @GetMapping
    public List<Admin> getAllAdmins() {
        return adminService.getAllAdmins();
    }

    // Get admin by ID
    @GetMapping("/{adminId}")
    public Admin getAdmin(@PathVariable Integer adminId) {
        return adminService.getAdminById(adminId);
    }

    // Create new admin
    @PostMapping
    public Admin addAdmin(@RequestBody Admin admin) {
        return adminService.save(admin);
    }

    // Update admin
    @PutMapping("/{adminId}")
    public Admin updateAdmin(@PathVariable Integer adminId, @RequestBody Admin adminDetails) {
        Admin admin = adminService.getAdminById(adminId);
        if (admin != null) {
            admin.setAdName(adminDetails.getAdName());
            admin.setEmail(adminDetails.getEmail());
            admin.setStatus(adminDetails.getStatus());
            return adminService.save(admin);
        }
        return null;
    }

    // Delete admin
    @DeleteMapping("/{adminId}")
    public void deleteAdmin(@PathVariable Integer adminId) {
        adminService.deleteAdminById(adminId);
    }

    // Admin login
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Admin admin) {
        if (admin.getAdmId() == null || admin.getEmail() == null || admin.getEmail().isEmpty()) {
            return ResponseEntity.badRequest().body("Admin ID and Email are required");
        }
        Admin existingAdmin = adminService.login(admin.getAdmId(), admin.getEmail());
        if (existingAdmin != null) {
            return ResponseEntity.ok(existingAdmin);
        } else {
            return ResponseEntity.status(401).body("Invalid Admin ID or Email");
        }
    }
}
