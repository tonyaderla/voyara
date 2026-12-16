package com.voyara.repository;

import com.voyara.entity.Destination;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 💡 CONCEPT: Spring Data JPA automatically implements this interface at runtime!
 * You get findAll(), findById(), save(), deleteById(), and count() without writing ANY SQL.
 */
@Repository
public interface DestinationRepository extends JpaRepository<Destination, Long> {

    // Derived Query: Spring generates "SELECT * FROM destinations WHERE category = ?"
    List<Destination> findByCategoryIgnoreCase(String category);

    // Derived Query: Spring generates search across title or location
    List<Destination> findByTitleContainingIgnoreCaseOrLocationContainingIgnoreCase(String title, String location);
}
