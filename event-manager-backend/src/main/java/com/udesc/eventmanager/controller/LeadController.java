package com.udesc.eventmanager.controller;

import com.udesc.eventmanager.model.Lead;
import com.udesc.eventmanager.service.LeadService;
import com.udesc.eventmanager.service.StandService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/leads")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://192.168.1.3:3000"})
public class LeadController {
    
    private final LeadService leadService;
    private final StandService standService;
    
    @GetMapping
    public ResponseEntity<List<Lead>> getAllLeads() {
        return ResponseEntity.ok(leadService.findAll());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Lead> getLeadById(@PathVariable String id) {
        return leadService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/stand/{standId}")
    public ResponseEntity<List<Lead>> getLeadsByStand(@PathVariable String standId) {
        return standService.findById(standId)
                .map(stand -> ResponseEntity.ok(leadService.findByStand(stand)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/capture")
    public ResponseEntity<Lead> captureLeadByQrCode(@RequestBody Map<String, String> request) {
        try {
            String standId = request.get("standId");
            String qrCode = request.get("qrCode");
            String notes = request.get("notes");
            
            return standService.findById(standId)
                    .map(stand -> {
                        Lead lead = leadService.captureLeadByQrCode(stand, qrCode, notes);
                        return ResponseEntity.ok(lead);
                    })
                    .orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Lead> updateLead(@PathVariable String id, @RequestBody Lead lead) {
        if (!leadService.findById(id).isPresent()) {
            return ResponseEntity.notFound().build();
        }
        lead.setId(id);
        return ResponseEntity.ok(leadService.save(lead));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLead(@PathVariable String id) {
        if (!leadService.findById(id).isPresent()) {
            return ResponseEntity.notFound().build();
        }
        leadService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
