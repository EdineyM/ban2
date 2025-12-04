package com.udesc.eventmanager.service;

import com.udesc.eventmanager.dto.*;
import com.udesc.eventmanager.model.*;
import com.udesc.eventmanager.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReportService {
    
    private final EventRepository eventRepository;
    private final RegistrationRepository registrationRepository;
    private final UserRepository userRepository;
    private final EvaluationRepository evaluationRepository;

    public List<EventReportDTO> getEventsByPeriodAndCategory(
            LocalDateTime startDate, 
            LocalDateTime endDate, 
            String categoryId) {
        
        List<Event> events;
        
        if (categoryId != null && !categoryId.isEmpty()) {
            events = eventRepository.findAll().stream()
                    .filter(e -> e.getStartDate().isAfter(startDate) && 
                                e.getEndDate().isBefore(endDate) &&
                                e.getCategory() != null &&
                                e.getCategory().getId().equals(categoryId))
                    .collect(Collectors.toList());
        } else {
            events = eventRepository.findByStartDateBetween(startDate, endDate);
        }
        
        return events.stream().map(event -> {
            EventReportDTO dto = new EventReportDTO();
            dto.setEventId(event.getId());
            dto.setEventName(event.getName());
            dto.setCategoryName(event.getCategory() != null ? event.getCategory().getName() : "N/A");
            dto.setStartDate(event.getStartDate());
            dto.setEndDate(event.getEndDate());
            dto.setTotalRegistrations(registrationRepository.countByEvent(event));
            dto.setCheckedInCount(registrationRepository.countByEventAndStatus(
                    event, Registration.RegistrationStatus.CHECKED_IN));
            dto.setOrganizerName(event.getOrganizer().getName());
            dto.setLocationName(event.getLocation() != null ? event.getLocation().getName() : "N/A");
            return dto;
        }).collect(Collectors.toList());
    }

    public List<ParticipantReportDTO> getParticipantsByEvent(String eventId) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Evento não encontrado"));
        
        List<Registration> registrations = registrationRepository.findByEvent(event);
        
        return registrations.stream().map(reg -> {
            ParticipantReportDTO dto = new ParticipantReportDTO();
            dto.setParticipantId(reg.getParticipant().getId());
            dto.setParticipantName(reg.getParticipant().getName());
            dto.setParticipantEmail(reg.getParticipant().getEmail());
            dto.setParticipantPhone(reg.getParticipant().getPhone());
            dto.setTicketType(reg.getTicket() != null ? reg.getTicket().getType() : "N/A");
            dto.setRegistrationStatus(reg.getStatus().toString());
            dto.setRegisteredAt(reg.getRegisteredAt());
            dto.setCheckedInAt(reg.getCheckedInAt());
            dto.setCertificateIssued(reg.getCertificateIssued());
            return dto;
        }).collect(Collectors.toList());
    }

    public List<PopularEventDTO> getMostPopularEvents(Integer limit) {
        List<Event> allEvents = eventRepository.findAll();
        
        return allEvents.stream().map(event -> {
            PopularEventDTO dto = new PopularEventDTO();
            dto.setEventId(event.getId());
            dto.setEventName(event.getName());
            dto.setCategoryName(event.getCategory() != null ? event.getCategory().getName() : "N/A");
            dto.setRegistrationCount(registrationRepository.countByEvent(event));
            dto.setCheckedInCount(registrationRepository.countByEventAndStatus(
                    event, Registration.RegistrationStatus.CHECKED_IN));
            
            List<Evaluation> evaluations = evaluationRepository.findByEvent(event);
            Double avgRating = evaluations.stream()
                    .mapToInt(Evaluation::getRating)
                    .average()
                    .orElse(0.0);
            dto.setAverageRating(avgRating);
            dto.setStatus(event.getStatus().toString());
            return dto;
        })
        .sorted((a, b) -> b.getRegistrationCount().compareTo(a.getRegistrationCount()))
        .limit(limit != null ? limit : 10)
        .collect(Collectors.toList());
    }

    public List<OrganizerReportDTO> getOrganizerReport() {
        List<User> organizers = userRepository.findByRole(User.UserRole.ORGANIZER);
        
        return organizers.stream().map(organizer -> {
            OrganizerReportDTO dto = new OrganizerReportDTO();
            dto.setOrganizerId(organizer.getId());
            dto.setOrganizerName(organizer.getName());
            dto.setOrganizerEmail(organizer.getEmail());
            dto.setOrganization(organizer.getOrganization());
            
            List<Event> events = eventRepository.findByOrganizer(organizer);
            dto.setTotalEvents((long) events.size());
            
            Long completedEvents = events.stream()
                    .filter(e -> e.getStatus() == Event.EventStatus.COMPLETED)
                    .count();
            dto.setCompletedEvents(completedEvents);
            
            Long totalParticipants = events.stream()
                    .mapToLong(event -> registrationRepository.countByEvent(event))
                    .sum();
            dto.setTotalParticipants(totalParticipants);
            
            return dto;
        }).collect(Collectors.toList());
    }
}
