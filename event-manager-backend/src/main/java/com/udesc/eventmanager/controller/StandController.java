package com.udesc.eventmanager.controller;

import com.udesc.eventmanager.model.Stand;
import com.udesc.eventmanager.service.StandService;
import com.udesc.eventmanager.service.EventService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/stands")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://192.168.1.3:3000"})
public class StandController {
    
    private final StandService standService;
    private final EventService eventService;
    
    @GetMapping
    public ResponseEntity<List<Stand>> getAllStands() {
        return ResponseEntity.ok(standService.findAll());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Stand> getStandById(@PathVariable String id) {
        return standService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/event/{eventId}")
    public ResponseEntity<List<Stand>> getStandsByEvent(@PathVariable String eventId) {
        return eventService.findById(eventId)
                .map(event -> ResponseEntity.ok(standService.findByEvent(event)))
                .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public ResponseEntity<?> createStand(@RequestBody Stand stand, @RequestHeader(value = "User-Role", required = false) String userRole) {

        if (!"ADMIN".equals(userRole) && !"ORGANIZER".equals(userRole)) {
            return ResponseEntity.status(403).body("Apenas administradores e organizadores podem criar stands");
        }
        return ResponseEntity.ok(standService.save(stand));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Stand> updateStand(@PathVariable String id, @RequestBody Stand stand) {
        if (!standService.findById(id).isPresent()) {
            return ResponseEntity.notFound().build();
        }
        stand.setId(id);
        return ResponseEntity.ok(standService.save(stand));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStand(@PathVariable String id) {
        if (!standService.findById(id).isPresent()) {
            return ResponseEntity.notFound().build();
        }
        standService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
