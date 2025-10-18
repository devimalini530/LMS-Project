package lms.application.controller;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import lms.application.entity.Admin;
import lms.application.entity.Material;
import lms.application.entity.Trainer;
import lms.application.service.AdminService;
import lms.application.service.MaterialService;
import lms.application.service.TrainerService;

@RestController
@RequestMapping("/Material")
@CrossOrigin(origins = "http://localhost:3000")
public class MaterialController {

    @Autowired
    private MaterialService materialService;

    @Autowired
    private TrainerService trainerService;

    @Autowired
    private AdminService adminService;

    private static final String UPLOAD_DIR = "uploads/materials";

    // ✅ Get all materials
    @GetMapping("/all")
    public List<Material> getAllMaterials() {
        return materialService.getAllMaterials();
    }

    // ✅ Add material
    @PostMapping("/add")
    public Material addMaterial(
            @RequestParam("mtFile") String mtFile,
            @RequestParam("topic") String topic,
            @RequestParam("trainerId") int trainerId,
            @RequestParam("adminId") int adminId,
            @RequestParam("file") MultipartFile file) throws IOException {

        // Create folder if not exists
        File uploadDir = new File(UPLOAD_DIR);
        if (!uploadDir.exists()) {
            uploadDir.mkdirs();
        }

        // Save file
        String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
        Path filePath = Paths.get(UPLOAD_DIR, fileName);
        Files.write(filePath, file.getBytes());

        // Prepare material entity
        Material material = new Material();
        material.setMtFile(mtFile);
        material.setTopic(topic);
        material.setFilePath(filePath.toString());

        // Get trainer and admin
        Trainer trainer = trainerService.getTrainerById(trainerId);
        Admin admin = adminService.getAdminById(adminId); // ✅ Corrected method

        material.setTrainer(trainer);
        material.setAdmin(admin);

        return materialService.save(material);
    }

    // ✅ View material file
    @GetMapping("/file/view/{id}")
    public ResponseEntity<Resource> viewFile(@PathVariable int id) throws IOException {
        Material material = materialService.getAllMaterials()
                                           .stream()
                                           .filter(m -> m.getMtId() == id)
                                           .findFirst()
                                           .orElse(null);

        if (material == null) return ResponseEntity.notFound().build();

        Path path = Paths.get(material.getFilePath());
        if (!Files.exists(path)) return ResponseEntity.notFound().build();

        Resource resource = new UrlResource(path.toUri());
        String contentType = Files.probeContentType(path);
        MediaType mediaType = (contentType != null) ? MediaType.parseMediaType(contentType)
                                                    : MediaType.APPLICATION_OCTET_STREAM;

        return ResponseEntity.ok()
                .contentType(mediaType)
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + path.getFileName() + "\"")
                .body(resource);
    }

    // ✅ Download material file
    @GetMapping("/file/download/{id}")
    public ResponseEntity<Resource> downloadFile(@PathVariable int id) throws IOException {
        Material material = materialService.getAllMaterials()
                                           .stream()
                                           .filter(m -> m.getMtId() == id)
                                           .findFirst()
                                           .orElse(null);

        if (material == null) return ResponseEntity.notFound().build();

        Path path = Paths.get(material.getFilePath());
        if (!Files.exists(path)) return ResponseEntity.notFound().build();

        Resource resource = new UrlResource(path.toUri());
        String contentType = Files.probeContentType(path);
        MediaType mediaType = (contentType != null) ? MediaType.parseMediaType(contentType)
                                                    : MediaType.APPLICATION_OCTET_STREAM;

        return ResponseEntity.ok()
                .contentType(mediaType)
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + path.getFileName() + "\"")
                .body(resource);
    }

    // ✅ Get materials by trainer id
    @GetMapping("/trainer/{trainerId}")
    public List<Material> getMaterialsByTrainer(@PathVariable int trainerId) {
        return materialService.getMaterialByTrainerId(trainerId);
    }
}
