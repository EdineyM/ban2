package com.udesc.eventmanager.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class EventReportDTO {
    private String eventId;
    private String eventName;
    private String categoryName;
    private LocalDateTime startDate;
    private LocalDateTime endDate;
    private Long totalRegistrations;
    private Long checkedInCount;
    private String organizerName;
    private String locationName;
}
