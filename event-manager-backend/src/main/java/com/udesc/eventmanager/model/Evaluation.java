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
@Document(collection = "evaluations")
public class Evaluation {
    
    @Id
    private String id;
    
    @DBRef
    private Event event;
    
    @DBRef
    private User participant;
    
    private Integer rating; // 1-5 estrelas
    private String comment;

    private Integer organizationRating;
    private Integer contentRating;
    private Integer locationRating;
    
    @CreatedDate
    private LocalDateTime evaluatedAt = LocalDateTime.now();
}
