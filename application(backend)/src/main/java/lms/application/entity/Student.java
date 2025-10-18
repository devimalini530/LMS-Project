package lms.application.entity;

import java.time.LocalDate;
import jakarta.persistence.*;

@Entity
@Table(name = "student_details")
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int st_id;

    @Column(nullable = false)
    private String st_name;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String phone;

    @Column(nullable = false)
    private String course;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private int reg_status = 0; // 0=pending, 1=approved, -1=rejected

    @Column(nullable = false)
    private int status = 1;

    @Column(nullable = false, updatable = false)
    private LocalDate date_added;

    @ManyToOne
    @JoinColumn(name = "adm_id", nullable = false)
    private Admin admin;

    @ManyToOne
    @JoinColumn(name = "tr_id", nullable = false)
    private Trainer trainer;

    @PrePersist
    protected void onCreate() {
        this.date_added = LocalDate.now();
    }

    // Getters & Setters
    public int getSt_id() { return st_id; }
    public void setSt_id(int st_id) { this.st_id = st_id; }

    public String getSt_name() { return st_name; }
    public void setSt_name(String st_name) { this.st_name = st_name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getCourse() { return course; }
    public void setCourse(String course) { this.course = course; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public int getReg_status() { return reg_status; }
    public void setReg_status(int reg_status) { this.reg_status = reg_status; }

    public int getStatus() { return status; }
    public void setStatus(int status) { this.status = status; }

    public LocalDate getDate_added() { return date_added; }
    public void setDate_added(LocalDate date_added) { this.date_added = date_added; }

    public Admin getAdmin() { return admin; }
    public void setAdmin(Admin admin) { this.admin = admin; }

    public Trainer getTrainer() { return trainer; }
    public void setTrainer(Trainer trainer) { this.trainer = trainer; }
}
