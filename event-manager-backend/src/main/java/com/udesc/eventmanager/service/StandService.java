package com.udesc.eventmanager.service;

import com.udesc.eventmanager.model.Stand;
import com.udesc.eventmanager.model.Event;
import com.udesc.eventmanager.repository.StandRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class StandService {
    
    private final StandRepository standRepository;
    
    public List<Stand> findAll() {
        return standRepository.findAll();
    }
    
    public Optional<Stand> findById(String id) {
        return standRepository.findById(id);
    }
    
    public List<Stand> findByEvent(Event event) {
        return standRepository.findByEvent(event);
    }
    
    public Stand save(Stand stand) {
        return standRepository.save(stand);
    }
    
    public void deleteById(String id) {
        standRepository.deleteById(id);
    }
}
