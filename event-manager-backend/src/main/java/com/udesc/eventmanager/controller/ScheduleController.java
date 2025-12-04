package com.udesc.eventmanager.controller;

import com.udesc.eventmanager.model.Schedule;
import com.udesc.eventmanager.service.ScheduleService;
import com.udesc.eventmanager.service.EventService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/schedules")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class ScheduleController {
    
    private final ScheduleService scheduleService;
    private final EventService eventService;
    
    @GetMapping
    public ResponseEntity<List<Schedule>> getAllSchedules() {
        return ResponseEntity.ok(scheduleService.findAll());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Schedule> getScheduleById(@PathVariable String id) {
        return scheduleService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/event/{eventId}")
    public ResponseEntity<List<Schedule>> getSchedulesByEvent(@PathVariable String eventId) {
        return eventService.findById(eventId)
                .map(event -> ResponseEntity.ok(scheduleService.findByEvent(event)))
                .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public ResponseEntity<Schedule> createSchedule(@RequestBody Schedule schedule) {
        return ResponseEntity.ok(scheduleService.save(schedule));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Schedule> updateSchedule(@PathVariable String id, @RequestBody Schedule schedule) {
        if (!scheduleService.findById(id).isPresent()) {
            return ResponseEntity.notFound().build();
        }
        schedule.setId(id);
        return ResponseEntity.ok(scheduleService.save(schedule));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSchedule(@PathVariable String id) {
        if (!scheduleService.findById(id).isPresent()) {
            return ResponseEntity.notFound().build();
        }
        scheduleService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
