package com.udesc.eventmanager.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PopularEventDTO {
    private String eventId;
    private String eventName;
    private String categoryName;
    private Long registrationCount;
    private Long checkedInCount;
    private Double averageRating;
    private String status;
}
