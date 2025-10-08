package com.example.gonegourment.repository;

import com.example.gonegourment.domain.RestaurantBrand;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RestaurantBrandRepository extends JpaRepository<RestaurantBrand, Long> {
    Optional<RestaurantBrand> findByCodeIgnoreCase(String code);
    boolean existsByCodeIgnoreCase(String code);
}

