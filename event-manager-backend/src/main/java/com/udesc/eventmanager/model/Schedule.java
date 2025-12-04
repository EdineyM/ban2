package com.udesc.eventmanager.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DBRef;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "schedules")
public class Schedule {
    
    @Id
    private String id;
    
    @DBRef
    private Event event;
    
    private String title;
    private String description;
    
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    
    @DBRef
    private User speaker; // Palestrante
    
    private String room; // Sala/auditório
    private ScheduleType type; // TALK, WORKSHOP, PANEL, BREAK, etc
    
    public enum ScheduleType {
        TALK,
        WORKSHOP,
        PANEL,
        KEYNOTE,
        BREAK,
        NETWORKING,
        OTHER
    }
}
