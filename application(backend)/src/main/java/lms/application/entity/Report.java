package lms.application.entity;
import jakarta.persistence.*;

@Entity
@Table(name = "report_details")
public class Report {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "sno")
    private int sno;

    @Column(name = "batch_name", nullable = false)
    private String batchName;

    @Column(name = "report", nullable = false, length = 2000)
    private String report;

    // -------------------
    // Foreign key: Trainer
    @ManyToOne
    @JoinColumn(name = "tr_id", referencedColumnName = "tr_id", nullable = false)
    private Trainer trainer;

    // Foreign key: Admin
    @ManyToOne
    @JoinColumn(name = "adm_id", referencedColumnName = "adm_id", nullable = false)
    private Admin admin;

    // Foreign key: Batch
    @ManyToOne
    @JoinColumn(name = "bt_id", referencedColumnName = "bt_id", nullable = false)
    private Batch batch;

    // -------------------
    // Getters & Setters

    public int getSno() {
        return sno;
    }

    public void setSno(int sno) {
        this.sno = sno;
    }

    public String getBatchName() {
        return batchName;
    }

    public void setBatchName(String batchName) {
        this.batchName = batchName;
    }

    public String getReport() {
        return report;
    }

    public void setReport(String report) {
        this.report = report;
    }

    public Trainer getTrainer() {
        return trainer;
    }

    public void setTrainer(Trainer trainer) {
        this.trainer = trainer;
    }

    public Admin getAdmin() {
        return admin;
    }

    public void setAdmin(Admin admin) {
        this.admin = admin;
    }

    public Batch getBatch() {
        return batch;
    }

    public void setBatch(Batch batch) {
        this.batch = batch;
    }
}

