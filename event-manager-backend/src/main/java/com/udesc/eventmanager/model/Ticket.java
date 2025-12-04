package com.udesc.eventmanager.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DBRef;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "tickets")
public class Ticket {
    
    @Id
    private String id;
    
    @DBRef
    private Event event;
    
    private String type; // VIP, STANDARD, STUDENT, etc
    private String description;
    private BigDecimal price;
    private Integer quantity;
    private Integer availableQuantity;
    
    private Boolean active;
}
