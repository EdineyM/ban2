package com.udesc.eventmanager.controller;

import com.udesc.eventmanager.dto.*;
import com.udesc.eventmanager.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/reports")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class ReportController {
    
    private final ReportService reportService;

    @GetMapping("/events-by-period")
    public ResponseEntity<List<EventReportDTO>> getEventsByPeriodAndCategory(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate,
            @RequestParam(required = false) String categoryId) {
        
        List<EventReportDTO> report = reportService.getEventsByPeriodAndCategory(
                startDate, endDate, categoryId);
        return ResponseEntity.ok(report);
    }

    @GetMapping("/participants-by-event/{eventId}")
    public ResponseEntity<List<ParticipantReportDTO>> getParticipantsByEvent(
            @PathVariable String eventId) {
        
        List<ParticipantReportDTO> report = reportService.getParticipantsByEvent(eventId);
        return ResponseEntity.ok(report);
    }

    @GetMapping("/popular-events")
    public ResponseEntity<List<PopularEventDTO>> getMostPopularEvents(
            @RequestParam(required = false, defaultValue = "10") Integer limit) {
        
        List<PopularEventDTO> report = reportService.getMostPopularEvents(limit);
        return ResponseEntity.ok(report);
    }

    @GetMapping("/organizers")
    public ResponseEntity<List<OrganizerReportDTO>> getOrganizerReport() {
        List<OrganizerReportDTO> report = reportService.getOrganizerReport();
        return ResponseEntity.ok(report);
    }
}
