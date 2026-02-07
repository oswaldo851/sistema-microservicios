package com.oswaldo.citas.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "hueseros")
public class Hueseros {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;
    @Column(length = 255)
    private String image;
    @Column(nullable = false, length = 100)
    private String name;
    @Column(nullable = false, length = 100)
    private String nameci;
    @Column(length = 500)
    private String topic;
    @Column(length = 100)
    private String cause;
    @Column(length = 100)
    private String simp;
    @Column(length = 100)
    private String solution;
    @Column(length = 30)
    private String status;
    // 🔹 Constructor vacío (JPA)
    public Hueseros() {}
    // 🔹 Constructor útil
    public Hueseros(
            String image,
            String name,
            String nameci,
            String topic,
            String cause,
            String simp,
            String solution,
            String status
    ) {
        this.image = image;
        this.name = name;
        this.nameci = nameci;
        this.topic = topic;
        this.cause = cause;
        this.simp = simp;
        this.solution = solution;
        this.status = status;
    }
    // 🔹 Getters y Setters
    public Long getId() { return id;}
    public void setId(Long id) { this.id = id; }
    public String getImage() { return image;}
    public void setImage(String image) {this.image = image;}
    public String getName() {return name;}
    public void setName(String name) {this.name = name;}
    public String getNameci() {return nameci;}
    public void setNameci(String nameci) {this.nameci = nameci;}
    public String getTopic() {return topic;}
    public void setTopic(String topic) {this.topic = topic;}
    public String getCause() {return cause;}
    public void setCause(String cause) {this.cause = cause;}
    public String getSimp() {return simp;}
    public void setSimp(String simp) {this.simp = simp;}
    public String getSolution() {return solution;}
    public void setSolution(String solution) {this.solution = solution;}
    public String getStatus() {return status;}
    public void setStatus(String status) {this.status = status;}
}

