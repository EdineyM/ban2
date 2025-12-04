package com.udesc.eventmanager.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DBRef;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "stands")
public class Stand {
    
    @Id
    private String id;
    
    @DBRef
    private Event event;
    
    @DBRef
    private User organizer; // Organizador responsável pelo stand (ADMIN ou ORGANIZER)
    
    private String companyName;
    private String description;
    private String logoUrl;
    
    private String contactEmail;
    private String contactPhone;
    private String website;
    
    private String standNumber; // Número/posição do stand
    private String category; // Patrocinador, Expositor, etc
}
