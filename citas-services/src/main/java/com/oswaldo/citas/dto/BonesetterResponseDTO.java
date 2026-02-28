package com.oswaldo.citas.dto;

import java.time.LocalDate;

public class BonesetterResponseDTO {

    private Long id;
    private String image;
    private String firstName;
    private String lastName;
    private String bio;
    private String gender;
    private String state;
    private LocalDate birthDate;
    private Integer experienceYears;
    private String agreement;
    private String contactForm;
    private String municipality;
    private String status;

    public BonesetterResponseDTO(
            Long id,
            String image,
            String firstName,
            String lastName,
            String bio,
            String gender,
            String state,
            LocalDate birthDate,
            Integer experienceYears,
            String agreement,
            String contactForm,
            String municipality,
            String status) {

        this.id = id;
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

    // GETTERS
    public Long getId() { return id; }
    public String getImage() { return image; }
    public String getFirstName() { return firstName; }
    public String getLastName() { return lastName; }
    public String getBio() { return bio; }
    public String getGender() { return gender; }
    public String getState() { return state; }
    public LocalDate getBirthDate() { return birthDate; }
    public Integer getExperienceYears() { return experienceYears; }
    public String getAgreement() { return agreement; }
    public String getContactForm() { return contactForm; }
    public String getMunicipality() { return municipality; }
    public String getStatus() { return status; }
}
