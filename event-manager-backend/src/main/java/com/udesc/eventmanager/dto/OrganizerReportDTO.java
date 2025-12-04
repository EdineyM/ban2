package com.udesc.eventmanager.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrganizerReportDTO {
    private String organizerId;
    private String organizerName;
    private String organizerEmail;
    private String organization;
    private Long totalEvents;
    private Long completedEvents;
    private Long totalParticipants;
}
