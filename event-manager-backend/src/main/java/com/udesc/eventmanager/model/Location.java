package com.udesc.eventmanager.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "locations")
public class Location {
    
    @Id
    private String id;
    
    private String name;
    private String address;
    private String city;
    private String state;
    private String zipCode;
    private Integer capacity;
    
    private Double latitude;
    private Double longitude;
}
