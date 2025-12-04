package com.udesc.eventmanager.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ParticipantReportDTO {
    private String participantId;
    private String participantName;
    private String participantEmail;
    private String participantPhone;
    private String ticketType;
    private String registrationStatus;
    private LocalDateTime registeredAt;
    private LocalDateTime checkedInAt;
    private Boolean certificateIssued;
}
