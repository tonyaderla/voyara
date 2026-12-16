package com.voyara.service;

import com.voyara.entity.Destination;
import com.voyara.repository.DestinationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DestinationService {

    private final DestinationRepository destinationRepository;

    @Autowired
    public DestinationService(DestinationRepository destinationRepository) {
        this.destinationRepository = destinationRepository;
    }

    public List<Destination> getAllDestinations() {
        return destinationRepository.findAll();
    }

    public Optional<Destination> getDestinationById(Long id) {
        return destinationRepository.findById(id);
    }

    public List<Destination> getDestinationsByCategory(String category) {
        return destinationRepository.findByCategoryIgnoreCase(category);
    }

    public List<Destination> searchDestinations(String query) {
        if (query == null || query.trim().isEmpty()) {
            return destinationRepository.findAll();
        }
        return destinationRepository.findByTitleContainingIgnoreCaseOrLocationContainingIgnoreCase(query, query);
    }

    public Destination createDestination(Destination destination) {
        return destinationRepository.save(destination);
    }
}
