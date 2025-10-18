package lms.application.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "trainer_details")
public class Trainer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "tr_id")
    private int trId;

    @Column(name = "tr_name", nullable = false)
    private String trName;

    @Column(name = "email", unique = true, nullable = false)
    private String email;

    @Column(name = "course")
    private String course;

    @Column(name = "subject")
    private String subject;

    @Column(name = "status")
    private String status;

    @ManyToOne
    @JoinColumn(name = "adm_id")
    private Admin admin;

    // getters and setters
    public int getTrId() {
        return trId;
    }

    public void setTrId(int trId) {
        this.trId = trId;
    }

    public String getTrName() {
        return trName;
    }

    public void setTrName(String trName) {
        this.trName = trName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getCourse() {
        return course;
    }

    public void setCourse(String course) {
        this.course = course;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Admin getAdmin() {
        return admin;
    }

    public void setAdmin(Admin admin) {
        this.admin = admin;
    }
}
