package com.oswaldo.citas.dto;

import java.time.LocalDate;

public class BonesetterDTO {
    private String firstName;
    private String lastName;
    private String bio;
    private String gender;
    private String state;
    private LocalDate birthDate;
    private Integer experienceYears;
    private String agreement; // 👈 URL, NO MultipartFile
    private String contactForm;
    private String municipality;
    private String status;
    private String image;


    // getters y setters
    public String getImage() {return image;}
    public void setImage(String image) {this.image = image;}
    public String getFirstName() {return firstName;}
    public void setFirstName(String firstName) {this.firstName = firstName;}
    public String getLastName() {return lastName;}
    public void setLastName(String lastName) {this.lastName = lastName;}
    public String getBio() {return bio;}
    public void setBio(String bio) {this.bio = bio;}
    public String getGender() {return gender;}
    public void setGender(String gender) {this.gender = gender;}
    public String getState() {return state;}
    public void setState(String state) {this.state = state;}
    public LocalDate getBirthDate() {return birthDate;}
    public void setBirthDate(LocalDate birthDate) {this.birthDate = birthDate;}
    public Integer getExperienceYears() {return experienceYears;}
    public void setExperienceYears(Integer experienceYears) {this.experienceYears = experienceYears;}
    public String getAgreement() {return agreement;}
    public void setAgreement(String agreement) {this.agreement = agreement;}
    public String getContactForm() {return contactForm;}
    public void setContactForm(String contactForm) {this.contactForm = contactForm;}
    public String getMunicipality() {return municipality;}
    public void setMunicipality(String municipality) {this.municipality = municipality;}
    public String getStatus() {return status;}
    public void setStatus(String status) {this.status = status;}
}
