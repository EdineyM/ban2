package com.udesc.eventmanager.controller;

import com.udesc.eventmanager.model.Registration;
import com.udesc.eventmanager.service.RegistrationService;
import com.udesc.eventmanager.service.EventService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/registrations")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://192.168.1.3:3000"})
public class RegistrationController {
    
    private final RegistrationService registrationService;
    private final EventService eventService;
    
    @GetMapping
    public ResponseEntity<List<Registration>> getAllRegistrations() {
        return ResponseEntity.ok(registrationService.findAll());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Registration> getRegistrationById(@PathVariable String id) {
        return registrationService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/event/{eventId}")
    public ResponseEntity<List<Registration>> getRegistrationsByEvent(@PathVariable String eventId) {
        return eventService.findById(eventId)
                .map(event -> ResponseEntity.ok(registrationService.findByEvent(event)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/register")
    public ResponseEntity<Registration> registerParticipant(@RequestBody Registration registration) {
        try {
            Registration saved = registrationService.registerParticipant(registration);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping("/checkin")
    public ResponseEntity<Registration> checkIn(@RequestBody Map<String, String> request) {
        try {
            String qrCode = request.get("qrCode");
            Registration updated = registrationService.checkIn(qrCode);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping("/{id}/certificate")
    public ResponseEntity<Registration> issueCertificate(
            @PathVariable String id,
            @RequestBody Map<String, String> request) {
        try {
            String certificateUrl = request.get("certificateUrl");
            Registration updated = registrationService.issueCertificate(id, certificateUrl);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Registration> updateRegistration(
            @PathVariable String id,
            @RequestBody Registration registration) {
        if (!registrationService.findById(id).isPresent()) {
            return ResponseEntity.notFound().build();
        }
        registration.setId(id);
        return ResponseEntity.ok(registrationService.save(registration));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRegistration(@PathVariable String id) {
        if (!registrationService.findById(id).isPresent()) {
            return ResponseEntity.notFound().build();
        }
        registrationService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
