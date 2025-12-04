package com.udesc.eventmanager.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DBRef;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "leads")
public class Lead {
    
    @Id
    private String id;
    
    @DBRef
    private Stand stand;
    
    @DBRef
    private User participant;
    
    @DBRef
    private Event event;
    
    private String notes; // Notas do representante do stand
    private LeadStatus status; // NEW, CONTACTED, QUALIFIED, CONVERTED, LOST
    
    @CreatedDate
    private LocalDateTime capturedAt;
    
    public enum LeadStatus {
        NEW,
        CONTACTED,
        QUALIFIED,
        CONVERTED,
        LOST
    }
}
