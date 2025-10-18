package lms.application.service;
import lms.application.entity.Report;
import lms.application.repository.ReportRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReportService {

    @Autowired
    private ReportRepository reportRepository;

    // Save
    public Report saveReport(Report report) {
        return reportRepository.save(report);
    }

    // Get all reports (Admin)
    public List<Report> getAllReports() {
        return reportRepository.findAll();
    }

    // Get reports by trainer
    public List<Report> getReportsByTrainerId(int trainerId) {
        return reportRepository.findByTrainer_TrId(trainerId);
    }

    // Update
    public Report updateReport(int id, Report updatedReport) {
        return reportRepository.findById(id).map(report -> {
            report.setBatchName(updatedReport.getBatchName());
            report.setReport(updatedReport.getReport());
            return reportRepository.save(report);
        }).orElseThrow(() -> new RuntimeException("Report not found with id " + id));
    }

    // Delete
    public void deleteReport(int id) {
        reportRepository.deleteById(id);
    }
}
