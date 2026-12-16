package com.voyara.controller;

import com.voyara.entity.Destination;
import com.voyara.service.DestinationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 💡 CONCEPT: @RestController marks this class as an HTTP API endpoint handler.
 * Every method return value is automatically serialized into JSON.
 */
@RestController
@RequestMapping("/api/destinations")
public class DestinationController {

    private final DestinationService destinationService;

    @Autowired
    public DestinationController(DestinationService destinationService) {
        this.destinationService = destinationService;
    }

    // GET /api/destinations - Retrieve all destinations (with optional search query)
    @GetMapping
    public ResponseEntity<List<Destination>> getAllDestinations(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String category) {
        
        if (category != null && !category.equalsIgnoreCase("ALL")) {
            return ResponseEntity.ok(destinationService.getDestinationsByCategory(category));
        }

        if (search != null && !search.trim().isEmpty()) {
            return ResponseEntity.ok(destinationService.searchDestinations(search));
        }

        return ResponseEntity.ok(destinationService.getAllDestinations());
    }

    // GET /api/destinations/{id} - Retrieve single destination by ID
    @GetMapping("/{id}")
    public ResponseEntity<Destination> getDestinationById(@PathVariable Long id) {
        return destinationService.getDestinationById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST /api/destinations - Add a new destination
    @PostMapping
    public ResponseEntity<Destination> createDestination(@RequestBody Destination destination) {
        Destination created = destinationService.createDestination(destination);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }
}
