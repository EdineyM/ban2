package com.udesc.eventmanager.controller;

import com.udesc.eventmanager.model.Event;
import com.udesc.eventmanager.model.User;
import com.udesc.eventmanager.model.Category;
import com.udesc.eventmanager.service.EventService;
import com.udesc.eventmanager.service.UserService;
import com.udesc.eventmanager.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/events")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://192.168.1.3:3000"})
public class EventController {
    
    private final EventService eventService;
    private final UserService userService;
    private final CategoryService categoryService;
    
    @GetMapping
    public ResponseEntity<List<Event>> getAllEvents() {
        return ResponseEntity.ok(eventService.findAll());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Event> getEventById(@PathVariable String id) {
        return eventService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/organizer/{organizerId}")
    public ResponseEntity<List<Event>> getEventsByOrganizer(@PathVariable String organizerId) {
        return userService.findById(organizerId)
                .map(organizer -> ResponseEntity.ok(eventService.findByOrganizer(organizer)))
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/category/{categoryId}")
    public ResponseEntity<List<Event>> getEventsByCategory(@PathVariable String categoryId) {
        return categoryService.findById(categoryId)
                .map(category -> ResponseEntity.ok(eventService.findByCategory(category)))
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Event>> getEventsByStatus(@PathVariable Event.EventStatus status) {
        return ResponseEntity.ok(eventService.findByStatus(status));
    }
    
    @GetMapping("/period")
    public ResponseEntity<List<Event>> getEventsByPeriod(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime end) {
        return ResponseEntity.ok(eventService.findByPeriod(start, end));
    }
    
    @PostMapping
    public ResponseEntity<?> createEvent(@RequestBody Event event, @RequestHeader(value = "User-Role", required = false) String userRole) {

        if (!"ADMIN".equals(userRole)) {
            return ResponseEntity.status(403).body("Apenas administradores podem criar eventos");
        }
        return ResponseEntity.ok(eventService.save(event));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Event> updateEvent(@PathVariable String id, @RequestBody Event event) {
        if (!eventService.findById(id).isPresent()) {
            return ResponseEntity.notFound().build();
        }
        event.setId(id);
        return ResponseEntity.ok(eventService.save(event));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEvent(@PathVariable String id) {
        if (!eventService.findById(id).isPresent()) {
            return ResponseEntity.notFound().build();
        }
        eventService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
