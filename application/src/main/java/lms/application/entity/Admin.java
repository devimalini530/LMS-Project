package lms.application.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "admin_details")
public class Admin {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // AUTO_INCREMENT
    @Column(name = "adm_id")
    private Integer admId;

    @Column(name = "ad_name", nullable = false)
    private String adName;

    @Column(name = "email", nullable = false, unique = true)
    private String email;

    @Column(name = "status")
    private Integer status; // 1 = active, 0 = inactive

    // Getters & Setters
    public Integer getAdmId() {
        return admId;
    }

    public void setAdmId(Integer admId) {
        this.admId = admId;
    }

    public String getAdName() {
        return adName;
    }

    public void setAdName(String adName) {
        this.adName = adName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Integer getStatus() {
        return status;
    }

    public void setStatus(Integer status) {
        this.status = status;
    }
}
