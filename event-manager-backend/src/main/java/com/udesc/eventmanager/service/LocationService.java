package com.udesc.eventmanager.service;

import com.udesc.eventmanager.model.Location;
import com.udesc.eventmanager.repository.LocationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class LocationService {
    
    private final LocationRepository locationRepository;
    
    public List<Location> findAll() {
        return locationRepository.findAll();
    }
    
    public Optional<Location> findById(String id) {
        return locationRepository.findById(id);
    }
    
    public Location save(Location location) {
        return locationRepository.save(location);
    }
    
    public void deleteById(String id) {
        locationRepository.deleteById(id);
    }
}
