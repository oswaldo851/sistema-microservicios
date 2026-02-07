package com.oswaldo.citas.dto;

public class HueseroDTO {

    private String name;
    private String nameci;
    private String topic;
    private String cause;
    private String simp;
    private String solution;
    private String status;
    private String image; // 👈 URL, NO MultipartFile

    // getters y setters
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
    public String getImage() { return image;}
    public void setImage(String image) {this.image = image;}
}

