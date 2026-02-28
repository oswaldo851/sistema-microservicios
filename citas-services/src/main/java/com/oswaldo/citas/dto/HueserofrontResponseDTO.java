package com.oswaldo.citas.dto;

public class HueserofrontResponseDTO {
    private Long id;
    private String name;
    private String nameci;
    private String topic;
    private String cause;
    private String simp;
    private String solution;
    private String status;
    private String imageUrl;

    public HueserofrontResponseDTO(Long id, String name, String nameci, String topic, String cause, String simp, String solution, String status,String imageUrl) {
        this.id = id;
        this.name = name;
        this.nameci = nameci;
        this.topic = topic;
        this.cause = cause;
        this.simp = simp;
        this.solution = solution;
        this.status = status;
        this.imageUrl = imageUrl;
    }

    // getters
    public Long getId() { return id; }
    public String getName() { return name; }
    public String getNameci() { return nameci; }
    public String getTopic() { return topic; }
    public String getCause() { return cause; }
    public String getSimp() { return simp; }
    public String getSolution() { return solution; }
    public String getStatus() { return status; }
    public String getImageUrl() { return imageUrl; }
}
