package com.udesc.eventmanager.service;

import com.udesc.eventmanager.model.Lead;
import com.udesc.eventmanager.model.Stand;
import com.udesc.eventmanager.model.User;
import com.udesc.eventmanager.model.Registration;
import com.udesc.eventmanager.repository.LeadRepository;
import com.udesc.eventmanager.repository.RegistrationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class LeadService {
    
    private final LeadRepository leadRepository;
    private final RegistrationRepository registrationRepository;
    
    public List<Lead> findAll() {
        return leadRepository.findAll();
    }
    
    public Optional<Lead> findById(String id) {
        return leadRepository.findById(id);
    }
    
    public List<Lead> findByStand(Stand stand) {
        return leadRepository.findByStand(stand);
    }
    
    public Long countByStand(Stand stand) {
        return leadRepository.countByStand(stand);
    }

    public Lead captureLeadByQrCode(Stand stand, String qrCode, String notes) {
        Optional<Registration> regOpt = registrationRepository.findByQrCode(qrCode);
        if (regOpt.isPresent()) {
            Registration registration = regOpt.get();
            
            Lead lead = new Lead();
            lead.setStand(stand);
            lead.setParticipant(registration.getParticipant());
            lead.setEvent(registration.getEvent());
            lead.setNotes(notes);
            lead.setStatus(Lead.LeadStatus.NEW);
            
            return leadRepository.save(lead);
        }
        throw new RuntimeException("QR Code inválido");
    }
    
    public Lead save(Lead lead) {
        return leadRepository.save(lead);
    }
    
    public void deleteById(String id) {
        leadRepository.deleteById(id);
    }
}
