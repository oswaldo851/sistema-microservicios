package com.oswaldo.citas.entity;

import java.time.LocalDate;

import jakarta.persistence.*;

@Entity
@Table(name = "bonesetters")
public class Bonesetters {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long Id;

    @Column(length = 255)
    private String image;

    @Column(name = "first_name", length = 100)
    private String firstName;

    @Column(name = "last_name", length = 100)
    private String lastName;

    @Column(length = 500)
    private String bio;

    @Column(length = 20)
    private String gender;

    @Column(length = 100)
    private String state;

    @Column(name = "birth_date")
    private LocalDate birthDate;

    @Column(name = "experience_years")
    private Integer experienceYears;

    @Column(length = 100)
    private Boolean agreement;

    @Column(name = "contact_form")
    private Boolean contactForm;

    @Column(length = 100)
    private String municipality;

    @Column(length = 30)
    private String status;

    // 🔹 Constructor vacío (JPA)
    public Bonesetters() {}

    // 🔹 Constructor útil
    public Bonesetters(
            String image,
            String firstName,
            String lastName,
            String bio,
            String gender,
            String state,
            LocalDate birthDate,
            Integer experienceYears,
            Boolean agreement,
            Boolean contactForm,
            String municipality,
            String status
    ) {
        this.image = image;
        this.firstName = firstName;
        this.lastName = lastName;
        this.bio = bio;
        this.gender = gender;
        this.state = state;
        this.birthDate = birthDate;
        this.experienceYears = experienceYears;
        this.agreement = agreement;
        this.contactForm = contactForm;
        this.municipality = municipality;
        this.status = status;
    }

    // 🔹 Getters y Setters

    public Long getId() {
        return Id;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getBio() {
        return bio;
    }

    public void setBio(String bio) {
        this.bio = bio;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public LocalDate getBirthDate() {
        return birthDate;
    }

    public void setBirthDate(LocalDate birthDate) {
        this.birthDate = birthDate;
    }

    public Integer getExperienceYears() {
        return experienceYears;
    }

    public void setExperienceYears(Integer experienceYears) {
        this.experienceYears = experienceYears;
    }

    public Boolean getAgreement() {
        return agreement;
    }

    public void setAgreement(Boolean agreement) {
        this.agreement = agreement;
    }

    public Boolean getContactForm() {
        return contactForm;
    }

    public void setContactForm(Boolean contactForm) {
        this.contactForm = contactForm;
    }

    public String getMunicipality() {
        return municipality;
    }

    public void setMunicipality(String municipality) {
        this.municipality = municipality;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}

