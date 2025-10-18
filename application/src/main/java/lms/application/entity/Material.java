package lms.application.entity;

import jakarta.persistence.*;

@Entity
@Table(name="Material_details")
public class Material {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int mtId;

    @Column
    private String filePath;

    @Column
    private String mtFile;

    @Column
    private String topic;

    @ManyToOne
    @JoinColumn(name = "adm_id", referencedColumnName="adm_id")
    private Admin admin;

    @ManyToOne
    @JoinColumn(name = "tr_id", referencedColumnName="tr_id")
    private Trainer trainer;

    // Getters & Setters
    public int getMtId() { return mtId; }
    public void setMtId(int mtId) { this.mtId = mtId; }

    public String getFilePath() { return filePath; }
    public void setFilePath(String filePath) { this.filePath = filePath; }

    public String getMtFile() { return mtFile; }
    public void setMtFile(String mtFile) { this.mtFile = mtFile; }

    public String getTopic() { return topic; }
    public void setTopic(String topic) { this.topic = topic; }

    public Admin getAdmin() { return admin; }
    public void setAdmin(Admin admin) { this.admin = admin; }

    public Trainer getTrainer() { return trainer; }
    public void setTrainer(Trainer trainer) { this.trainer = trainer; }
}
