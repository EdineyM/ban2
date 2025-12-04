package com.udesc.eventmanager.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DBRef;

import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "events")
public class Event {
    
    @Id
    private String id;
    
    private String name;
    private String description;
    private String imageUrl;
    
    private LocalDateTime startDate;
    private LocalDateTime endDate;
    
    @DBRef
    private User organizer;
    
    @DBRef
    private Category category;
    
    @DBRef
    private Location location;
    
    private Integer maxParticipants;
    private EventStatus status; // DRAFT, PUBLISHED, ONGOING, COMPLETED, CANCELLED
    
    private Boolean requiresTicket;
    
    @CreatedDate
    private LocalDateTime createdAt;
    
    @LastModifiedDate
    private LocalDateTime updatedAt;
    
    public enum EventStatus {
        DRAFT,
        PUBLISHED,
        ONGOING,
        COMPLETED,
        CANCELLED
    }
}
