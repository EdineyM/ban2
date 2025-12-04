package com.udesc.eventmanager.service;

import com.udesc.eventmanager.model.Evaluation;
import com.udesc.eventmanager.model.Event;
import com.udesc.eventmanager.repository.EvaluationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class EvaluationService {
    
    private final EvaluationRepository evaluationRepository;
    
    public List<Evaluation> findAll() {
        return evaluationRepository.findAll();
    }
    
    public Optional<Evaluation> findById(String id) {
        return evaluationRepository.findById(id);
    }
    
    public List<Evaluation> findByEvent(Event event) {
        return evaluationRepository.findByEvent(event);
    }
    
    public Evaluation save(Evaluation evaluation) {
        return evaluationRepository.save(evaluation);
    }
    
    public void deleteById(String id) {
        evaluationRepository.deleteById(id);
    }
    
    public Double getAverageRating(Event event) {
        List<Evaluation> evaluations = evaluationRepository.findByEvent(event);
        return evaluations.stream()
                .mapToInt(Evaluation::getRating)
                .average()
                .orElse(0.0);
    }
}
