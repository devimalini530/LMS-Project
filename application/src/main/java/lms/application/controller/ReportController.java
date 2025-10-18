package lms.application.controller;
import lms.application.entity.Report;
import lms.application.service.ReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "http://localhost:3000")
public class ReportController {

    @Autowired
    private ReportService reportService;

    // ✅ Create report
    @PostMapping("/save")
    public ResponseEntity<Report> saveReport(@RequestBody Report report) {
        return ResponseEntity.ok(reportService.saveReport(report));
    }

    // ✅ Get all reports (Admin)
    @GetMapping("/all")
    public ResponseEntity<List<Report>> getAllReports() {
        return ResponseEntity.ok(reportService.getAllReports());
    }

    // ✅ Get reports by trainerId
    @GetMapping("/trainer/{trainerId}")
    public ResponseEntity<List<Report>> getReportsByTrainerId(@PathVariable int trainerId) {
        return ResponseEntity.ok(reportService.getReportsByTrainerId(trainerId));
    }

    // ✅ Update report
    @PutMapping("/update/{id}")
    public ResponseEntity<Report> updateReport(@PathVariable int id, @RequestBody Report updatedReport) {
        return ResponseEntity.ok(reportService.updateReport(id, updatedReport));
    }

    // ✅ Delete report
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteReport(@PathVariable int id) {
        reportService.deleteReport(id);
        return ResponseEntity.ok("Report deleted successfully!");
    }
}