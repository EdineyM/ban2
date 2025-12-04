package com.udesc.eventmanager.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.index.CompoundIndex;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "registrations")
@CompoundIndex(name = "event_participant", def = "{'event': 1, 'participant': 1}", unique = true)
public class Registration {
    
    @Id
    private String id;
    
    @DBRef
    private Event event;
    
    @DBRef
    private User participant;
    
    @DBRef
    private Ticket ticket;
    
    private RegistrationStatus status; // PENDING, CONFIRMED, CHECKED_IN, CANCELLED
    
    private String qrCode; // Código QR único para check-in
    
    private LocalDateTime checkedInAt;
    
    private Boolean certificateIssued;
    private String certificateUrl;
    
    @CreatedDate
    private LocalDateTime registeredAt;
    
    public enum RegistrationStatus {
        PENDING,
        CONFIRMED,
        CHECKED_IN,
        CANCELLED
    }
}
