package com.udesc.eventmanager.controller;

import com.udesc.eventmanager.model.Evaluation;
import com.udesc.eventmanager.service.EvaluationService;
import com.udesc.eventmanager.service.EventService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/evaluations")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class EvaluationController {
    
    private final EvaluationService evaluationService;
    private final EventService eventService;
    
    @GetMapping
    public ResponseEntity<List<Evaluation>> getAllEvaluations() {
        return ResponseEntity.ok(evaluationService.findAll());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Evaluation> getEvaluationById(@PathVariable String id) {
        return evaluationService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/event/{eventId}")
    public ResponseEntity<List<Evaluation>> getEvaluationsByEvent(@PathVariable String eventId) {
        return eventService.findById(eventId)
                .map(event -> ResponseEntity.ok(evaluationService.findByEvent(event)))
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/event/{eventId}/average")
    public ResponseEntity<Map<String, Double>> getAverageRating(@PathVariable String eventId) {
        return eventService.findById(eventId)
                .map(event -> {
                    Double average = evaluationService.getAverageRating(event);
                    return ResponseEntity.ok(Map.of("average", average));
                })
                .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public ResponseEntity<Evaluation> createEvaluation(@RequestBody Evaluation evaluation) {
        return ResponseEntity.ok(evaluationService.save(evaluation));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Evaluation> updateEvaluation(@PathVariable String id, @RequestBody Evaluation evaluation) {
        if (!evaluationService.findById(id).isPresent()) {
            return ResponseEntity.notFound().build();
        }
        evaluation.setId(id);
        return ResponseEntity.ok(evaluationService.save(evaluation));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEvaluation(@PathVariable String id) {
        if (!evaluationService.findById(id).isPresent()) {
            return ResponseEntity.notFound().build();
        }
        evaluationService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
